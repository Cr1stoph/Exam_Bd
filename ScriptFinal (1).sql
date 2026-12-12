SET SERVEROUTPUT ON;

/* =========================================================================
   1. FUNCIONES ALMACENADAS GLOBALES
   ========================================================================= */
CREATE OR REPLACE FUNCTION FN_CALCULAR_COSTO_ESTIMADO (
    p_dias NUMBER,
    p_valor_dia NUMBER
) RETURN NUMBER IS
BEGIN
    RETURN NVL(p_dias, 0) * NVL(p_valor_dia, 0);
END FN_CALCULAR_COSTO_ESTIMADO;
/

CREATE OR REPLACE FUNCTION FN_TOTAL_CAMIONES_REGISTRADOS RETURN NUMBER IS
    v_total NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_total FROM CAMION;
    RETURN v_total;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN 0;
END FN_TOTAL_CAMIONES_REGISTRADOS;
/

/* =========================================================================
   2. TABLA Y TRIGGERS DE AUDITORÍA Y SEGURIDAD
   ========================================================================= */
DROP TABLE AUDITORIA_ARRIENDO CASCADE CONSTRAINTS;
DROP SEQUENCE sq_audit_arriendo;

CREATE TABLE AUDITORIA_ARRIENDO (
    id_audit         NUMBER PRIMARY KEY,
    id_arriendo      NUMBER,
    monto_registrado NUMBER,
    fecha_registro   DATE,
    usuario          VARCHAR2(50)
);

CREATE SEQUENCE sq_audit_arriendo START WITH 1 INCREMENT BY 1;

-- TRIGGER DE AUDITORÍA CORREGIDO (Consulta el valor por día del camión)
CREATE OR REPLACE TRIGGER TRG_AUDITORIA_ARRIENDO
AFTER INSERT OR UPDATE ON ARRIENDO_CAMION
FOR EACH ROW
DECLARE
    v_valor_dia CAMION.valor_arriendo_dia%TYPE;
    v_dias      NUMBER;
BEGIN
    BEGIN
        SELECT valor_arriendo_dia INTO v_valor_dia
        FROM CAMION
        WHERE nro_patente = :NEW.nro_patente;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            v_valor_dia := 0;
    END;

    v_dias := NVL(:NEW.fecha_devolucion - :NEW.fecha_ini_arriendo, :NEW.dias_solicitados);

    INSERT INTO AUDITORIA_ARRIENDO (
        id_audit, id_arriendo, monto_registrado, fecha_registro, usuario
    ) VALUES (
        sq_audit_arriendo.NEXTVAL,
        :NEW.id_arriendo,
        FN_CALCULAR_COSTO_ESTIMADO(v_dias, v_valor_dia),
        SYSDATE,
        USER
    );
END TRG_AUDITORIA_ARRIENDO;
/

CREATE OR REPLACE TRIGGER TRG_SEGURIDAD_ARRIENDOS_STMNT
BEFORE INSERT OR UPDATE OR DELETE ON ARRIENDO_CAMION
BEGIN
    IF TO_CHAR(SYSDATE, 'HH24') NOT BETWEEN '08' AND '20' THEN
        DBMS_OUTPUT.PUT_LINE('ADVERTENCIA: Operación realizada fuera de horario laboral de atención (08:00 a 20:00).');
    END IF;
END TRG_SEGURIDAD_ARRIENDOS_STMNT;
/

/* =========================================================================
   3. PRIMER PACKAGE: PKG_TRUCK_RENTAL (GERENCIAL)
   ========================================================================= */
CREATE OR REPLACE PACKAGE PKG_TRUCK_RENTAL AS
    PROCEDURE PRC_GENERAR_REPORTE_GERENCIAL;
    PROCEDURE PRC_REPORTE_CLIENTE(p_numrun_cli IN NUMBER);
END PKG_TRUCK_RENTAL;
/

CREATE OR REPLACE PACKAGE BODY PKG_TRUCK_RENTAL AS

    FUNCTION FN_PRIVADA_FORMATO_RUT(p_numrun NUMBER) RETURN VARCHAR2 IS
    BEGIN
        RETURN TO_CHAR(p_numrun, '99G999G999') || '-X';
    END FN_PRIVADA_FORMATO_RUT;

    PROCEDURE PRC_GENERAR_REPORTE_GERENCIAL IS
        TYPE tr_resumen_arriendo IS RECORD (
            nombre_completo VARCHAR2(150),
            patente_camion  VARCHAR2(10),
            dias_arriendo   NUMBER,
            costo_estimado  NUMBER
        );
        v_info_arriendo tr_resumen_arriendo;

        TYPE tv_tipos_camion IS VARRAY(5) OF VARCHAR2(1);
        v_lista_tipos tv_tipos_camion := tv_tipos_camion('A', 'B', 'C', 'D', 'E');

        CURSOR c_camiones (p_id_tipo VARCHAR2) IS
            SELECT nro_patente, anio, valor_arriendo_dia
            FROM CAMION
            WHERE id_tipo_camion = p_id_tipo;

        CURSOR c_arriendos (p_patente VARCHAR2) IS
            SELECT c.pnombre_cli || ' ' || NVL(c.snombre_cli, '') || ' ' || c.appaterno_cli || ' ' || c.apmaterno_cli AS cliente,
                   a.fecha_ini_arriendo,
                   NVL(a.fecha_devolucion - a.fecha_ini_arriendo, a.dias_solicitados) AS dias
            FROM ARRIENDO_CAMION a
            JOIN CLIENTE c ON a.numrun_cli = c.numrun_cli
            WHERE a.nro_patente = p_patente;

        e_sin_historial EXCEPTION;
        v_contador_arriendos NUMBER := 0;
        v_total_recaudado NUMBER := 0;

    BEGIN
        DBMS_OUTPUT.PUT_LINE('=== REPORTE GERENCIAL DE ARRIENDOS POR TIPO DE CAMIÓN ===');
        
        FOR i IN 1..v_lista_tipos.COUNT LOOP
            DBMS_OUTPUT.PUT_LINE('--------------------------------------------------');
            DBMS_OUTPUT.PUT_LINE('Analizando Tipo de Camión ID: ' || v_lista_tipos(i));
            
            FOR r_camion IN c_camiones(v_lista_tipos(i)) LOOP
                DBMS_OUTPUT.PUT_LINE('  -> Revisando Patente: ' || r_camion.nro_patente || ' (Año: ' || r_camion.anio || ')');
                v_contador_arriendos := 0;
                
                FOR r_arriendo IN c_arriendos(r_camion.nro_patente) LOOP
                    v_contador_arriendos := v_contador_arriendos + 1;
                    
                    v_info_arriendo.nombre_completo := r_arriendo.cliente;
                    v_info_arriendo.patente_camion  := r_camion.nro_patente;
                    v_info_arriendo.dias_arriendo   := r_arriendo.dias;
                    v_info_arriendo.costo_estimado  := FN_CALCULAR_COSTO_ESTIMADO(r_arriendo.dias, r_camion.valor_arriendo_dia);
                    
                    v_total_recaudado := v_total_recaudado + v_info_arriendo.costo_estimado;
                    
                    DBMS_OUTPUT.PUT_LINE('      - Arrendado por: ' || v_info_arriendo.nombre_completo);
                    DBMS_OUTPUT.PUT_LINE('      - Días: ' || v_info_arriendo.dias_arriendo || ' | Ingreso: $' || v_info_arriendo.costo_estimado);
                END LOOP;
                
                BEGIN
                    IF v_contador_arriendos = 0 THEN
                        RAISE e_sin_historial;
                    END IF;
                EXCEPTION
                    WHEN e_sin_historial THEN
                        DBMS_OUTPUT.PUT_LINE('      [!] ALERTA: Este camión no registra movimientos en el sistema.');
                END;
                
            END LOOP;
        END LOOP;
        
        DBMS_OUTPUT.PUT_LINE('==================================================');
        DBMS_OUTPUT.PUT_LINE('TOTAL RECAUDADO ESTIMADO: $' || v_total_recaudado);

    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            DBMS_OUTPUT.PUT_LINE('ERROR CRÍTICO: No se encontraron datos en las tablas base.');
        WHEN ZERO_DIVIDE THEN
            DBMS_OUTPUT.PUT_LINE('ERROR CRÍTICO: Intento de división por cero en cálculos.');
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('ERROR INESPERADO: Ocurrió un error en la ejecución (' || SQLCODE || '): ' || SQLERRM);
            
    END PRC_GENERAR_REPORTE_GERENCIAL;

    PROCEDURE PRC_REPORTE_CLIENTE(p_numrun_cli IN NUMBER) IS
        v_rut_formato VARCHAR2(20);
    BEGIN
        v_rut_formato := FN_PRIVADA_FORMATO_RUT(p_numrun_cli);
        
        DBMS_OUTPUT.PUT_LINE('=== REPORTE INDIVIDUAL ===');
        DBMS_OUTPUT.PUT_LINE('Generando informe ejecutivo para el cliente RUN: ' || v_rut_formato);
        DBMS_OUTPUT.PUT_LINE('Contexto: La flota actual cuenta con ' || FN_TOTAL_CAMIONES_REGISTRADOS || ' camiones registrados.');
        DBMS_OUTPUT.PUT_LINE('--------------------------------------------------');
    END PRC_REPORTE_CLIENTE;

END PKG_TRUCK_RENTAL;
/

/* =========================================================================
   4. SEGUNDO PACKAGE: PKG_GESTION_CLIENTES (COMERCIAL)
   ========================================================================= */
CREATE OR REPLACE PACKAGE PKG_GESTION_CLIENTES AS

    FUNCTION FN_CATEGORIZAR_CLIENTE(
        p_numrun_cli IN NUMBER
    ) RETURN VARCHAR2;

    PROCEDURE PRC_PROCESAR_HISTORIAL_CLIENTE(
        p_numrun_cli IN NUMBER
    );

END PKG_GESTION_CLIENTES;
/

CREATE OR REPLACE PACKAGE BODY PKG_GESTION_CLIENTES AS

    FUNCTION FN_PRIVADA_VALORIZAR_DESCUENTO(
        p_categoria IN VARCHAR2
    ) RETURN NUMBER IS
    BEGIN
        CASE p_categoria
            WHEN 'VIP / FRECUENTE' THEN RETURN 0.15;
            WHEN 'REGULAR'         THEN RETURN 0.05;
            ELSE RETURN 0.00;
        END CASE;
    END FN_PRIVADA_VALORIZAR_DESCUENTO;

    FUNCTION FN_CATEGORIZAR_CLIENTE(
        p_numrun_cli IN NUMBER
    ) RETURN VARCHAR2 IS
        v_total_arriendos NUMBER := 0;
        v_categoria VARCHAR2(30);
    BEGIN
        SELECT COUNT(*)
        INTO v_total_arriendos
        FROM ARRIENDO_CAMION
        WHERE NUMRUN_CLI = p_numrun_cli;

        IF v_total_arriendos >= 5 THEN
            v_categoria := 'VIP / FRECUENTE';
        ELSIF v_total_arriendos BETWEEN 2 AND 4 THEN
            v_categoria := 'REGULAR';
        ELSE
            v_categoria := 'OCASIONAL / NUEVO';
        END IF;

        RETURN v_categoria;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RETURN 'SIN REGISTROS';
        WHEN OTHERS THEN
            RETURN 'ERROR AL CATEGORIZAR';
    END FN_CATEGORIZAR_CLIENTE;

    PROCEDURE PRC_PROCESAR_HISTORIAL_CLIENTE(
        p_numrun_cli IN NUMBER
    ) IS
        CURSOR c_contratos_cliente (p_run NUMBER) IS
            SELECT a.id_arriendo,
                   a.nro_patente,
                   NVL(a.fecha_devolucion - a.fecha_ini_arriendo, a.dias_solicitados) AS dias_arriendo,
                   c.valor_arriendo_dia
            FROM ARRIENDO_CAMION a
            JOIN CAMION c ON a.nro_patente = c.nro_patente
            WHERE a.numrun_cli = p_run;

        v_categoria VARCHAR2(30);
        v_pct_descuento NUMBER(3,2);
        v_monto_base NUMBER;
        v_monto_final NUMBER;
        v_contador NUMBER := 0;
        
        e_cliente_sin_contratos EXCEPTION;

    BEGIN
        v_categoria := FN_CATEGORIZAR_CLIENTE(p_numrun_cli);
        v_pct_descuento := FN_PRIVADA_VALORIZAR_DESCUENTO(v_categoria);

        DBMS_OUTPUT.PUT_LINE('----------------------------------------------------');
        DBMS_OUTPUT.PUT_LINE('INFORME COMERCIAL DE CLIENTE: RUN ' || p_numrun_cli);
        DBMS_OUTPUT.PUT_LINE('Categoría Asignada: ' || v_categoria);
        DBMS_OUTPUT.PUT_LINE('Descuento Aplicable: ' || (v_pct_descuento * 100) || '%');
        DBMS_OUTPUT.PUT_LINE('----------------------------------------------------');

        FOR r_contrato IN c_contratos_cliente(p_numrun_cli) LOOP
            v_contador := v_contador + 1;
            
            v_monto_base := FN_CALCULAR_COSTO_ESTIMADO(r_contrato.dias_arriendo, r_contrato.valor_arriendo_dia);
            v_monto_final := v_monto_base * (1 - v_pct_descuento);

            DBMS_OUTPUT.PUT_LINE(' Contrato ID: ' || r_contrato.id_arriendo || 
                                 ' | Patente: ' || r_contrato.nro_patente || 
                                 ' | Días: ' || r_contrato.dias_arriendo ||
                                 ' | Costo Final: $' || v_monto_final);
        END LOOP;

        IF v_contador = 0 THEN
            RAISE e_cliente_sin_contratos;
        END IF;

    EXCEPTION
        WHEN e_cliente_sin_contratos THEN
            DBMS_OUTPUT.PUT_LINE('[!] Alerta: El cliente RUN ' || p_numrun_cli || ' no tiene contratos en el sistema.');
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('[!] Error inesperado: (' || SQLCODE || ') ' || SQLERRM);
    END PRC_PROCESAR_HISTORIAL_CLIENTE;

END PKG_GESTION_CLIENTES;
/

/* =========================================================================
   5. BLOQUE DE PRUEBA GENERAL
   ========================================================================= */
BEGIN
    DBMS_OUTPUT.PUT_LINE('--- PRUEBA 1: PACKAGE GERENCIAL (SIN PARÁMETROS) ---');
    PKG_TRUCK_RENTAL.PRC_GENERAR_REPORTE_GERENCIAL;
    
    DBMS_OUTPUT.PUT_LINE(' ');
    
    DBMS_OUTPUT.PUT_LINE('--- PRUEBA 2: PACKAGE GERENCIAL (CON PARÁMETROS) ---');
    PKG_TRUCK_RENTAL.PRC_REPORTE_CLIENTE(10639521);
    
    DBMS_OUTPUT.PUT_LINE(' ');
    
    DBMS_OUTPUT.PUT_LINE('--- PRUEBA 3: PACKAGE COMERCIAL DE CLIENTES ---');
    PKG_GESTION_CLIENTES.PRC_PROCESAR_HISTORIAL_CLIENTE(10639521);
END;
/


/* ======================================================================
   SECCIÓN USO DE FUNCIONES Y PROCEDIMIENTOS EN SENTENCIAS SQL
   ====================================================================== */

-- 1. Invocando función global con parámetros en SELECT
SELECT FN_CALCULAR_COSTO_ESTIMADO(5, 45000) AS COSTO_5_DIAS FROM DUAL;

-- 2. Invocando función global sin parámetros en SELECT
SELECT FN_TOTAL_CAMIONES_REGISTRADOS AS TOTAL_CAMIONES FROM DUAL;

-- 3. Uso de función en SELECT sobre tablas con JOIN
SELECT a.id_arriendo, 
       a.nro_patente,
       NVL(a.fecha_devolucion - a.fecha_ini_arriendo, a.dias_solicitados) AS dias,
       c.valor_arriendo_dia,
       FN_CALCULAR_COSTO_ESTIMADO(
           NVL(a.fecha_devolucion - a.fecha_ini_arriendo, a.dias_solicitados), 
           c.valor_arriendo_dia
       ) AS costo_estimado
FROM ARRIENDO_CAMION a
JOIN CAMION c ON c.nro_patente = a.nro_patente
WHERE ROWNUM <= 10;

-- 4. Uso de función pública de Package dentro de un SELECT
SELECT numrun_cli, 
       pnombre_cli, 
       appaterno_cli,
       PKG_GESTION_CLIENTES.FN_CATEGORIZAR_CLIENTE(numrun_cli) AS CATEGORIA
FROM CLIENTE
WHERE ROWNUM <= 10;

-- 5. Invocación de Procedimiento Almacenado como sentencia SQL (CALL)
CALL PKG_TRUCK_RENTAL.PRC_REPORTE_CLIENTE(10639521);


/* ======================================================================
   EVIDENCIA Y PRUEBA DE EJECUCIÓN DE TRIGGERS
   ====================================================================== */

-- 1. INSERT (Dispara TRG_SEGURIDAD_ARRIENDOS_STMNT y TRG_AUDITORIA_ARRIENDO)
INSERT INTO ARRIENDO_CAMION (
    id_arriendo, 
    nro_patente, 
    numrun_cli, 
    fecha_ini_arriendo, 
    dias_solicitados, 
    fecha_devolucion
)
VALUES (
    (SELECT NVL(MAX(id_arriendo), 0) + 1 FROM ARRIENDO_CAMION),
    (SELECT MIN(nro_patente) FROM CAMION),
    10639521,
    SYSDATE,
    3,
    SYSDATE + 3
);

-- 2. UPDATE (Vuelve a disparar los triggers)
UPDATE ARRIENDO_CAMION
SET fecha_devolucion = fecha_devolucion + 2
WHERE id_arriendo = (SELECT MAX(id_arriendo) FROM ARRIENDO_CAMION);

-- 3. Consulta para verificar el registro automático de auditoría
SELECT id_audit, 
       id_arriendo, 
       monto_registrado, 
       TO_CHAR(fecha_registro, 'DD/MM/YYYY HH24:MI:SS') AS FECHA_REGISTRO, 
       usuario
FROM AUDITORIA_ARRIENDO 
ORDER BY id_audit DESC;

-- Revertimos la prueba para no alterar los datos base
ROLLBACK;