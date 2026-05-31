# ProviEmplea - Sistema de Empleabilidad Inversa 

**Evaluación Unidad 3 - Desarrollo Frontend y Backend**
**Instituto Profesional San Sebastián**
* **Equipo:** GBayivTeam**
* **Integrante:** Gabriela Urbano

## 1. Descripción del Proyecto

ProviEmplea es una plataforma digital que implementa un sistema de búsqueda inversa de empleo mediante un modelo de CV ciego, diseñado para mitigar sesgos en el proceso de reclutamiento al omitir datos sociodemográficos sensibles. 

El proyecto está construido bajo una arquitectura cliente-servidor, integrando una API RESTful en el Backend (Node.js, Express, MySQL) y una interfaz de usuario en el Frontend (React, Vite). El desarrollo cumple con los estándares de accesibilidad WCAG 2.1 y las directrices de la W3C.

---

## 2. Instrucciones de Despliegue

Para la correcta evaluación y ejecución del sistema, es necesario inicializar la base de datos, el servidor de la API y el entorno de desarrollo del cliente.

### 2.1. Configuración de la Base de Datos
1. Inicie su servidor local de base de datos MySQL (ej. XAMPP, WAMP, MySQL Server).
2. Ejecute el script `database.sql` (ubicado en el directorio `backend/docs/`) en su cliente SQL de preferencia.
3. El script estructurará automáticamente la base de datos `proviemplea_db`, sus tablas correspondientes y generará un registro de prueba.
*Nota técnica: La configuración de conexión asume credenciales de acceso locales por defecto (usuario `root` sin contraseña). Si su entorno difiere, modifique las variables correspondientes en el archivo `backend/.env`.*

### 2.2. Inicialización del Backend
1. Abra una terminal y diríjase al directorio correspondiente:
```bash
   cd backend