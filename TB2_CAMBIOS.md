# SafeLab TB2 — Cambios de la candidata

Origen: `safelab-platform-api-main (11).zip`. Comparar con la rama remota actual antes de aplicar.

| Acción | Archivo |
|---|---|
| Modificado | `.env.example` |
| Modificado | `Dockerfile` |
| Nuevo | `database/diagnostics/verify_tb2.sql` |
| Modificado | `pom.xml` |
| Nuevo | `scripts/seed-tb2-equipment.mjs` |
| Modificado | `src/main/java/com/safelab/platform/identityaccess/presentation/AuthController.java` |
| Nuevo | `src/main/java/com/safelab/platform/identityaccess/presentation/TermsConsent.java` |
| Modificado | `src/main/java/com/safelab/platform/identityaccess/presentation/dto/CompanyRegistrationRequest.java` |
| Modificado | `src/main/java/com/safelab/platform/identityaccess/presentation/dto/InvitationRegisterRequest.java` |
| Modificado | `src/main/java/com/safelab/platform/shared/infrastructure/OpenApiConfig.java` |
| Modificado | `src/main/java/com/safelab/platform/shared/interfaces/HealthController.java` |
| Modificado | `src/main/resources/i18n/messages.properties` |
| Modificado | `src/main/resources/i18n/messages_en.properties` |
| Modificado | `src/main/resources/i18n/messages_es.properties` |
| Nuevo | `src/test/java/com/safelab/platform/identityaccess/presentation/TermsConsentTest.java` |

Se agrega también este manifiesto y una copia de la guía de validación. No hay cambios en servicios remotos. Candidata sujeta a compilación completa y validación en staging antes de publicar.
