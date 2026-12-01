package com.safelab.platform.identityaccess.presentation;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.safelab.platform.shared.domain.ApiException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class TermsConsentTest {
    @Test void backwardsCompatibleDuringRollout() {
        assertDoesNotThrow(() -> TermsConsent.validate(null, null, false));
        assertThrows(ApiException.class, () -> TermsConsent.validate(null, null, true));
        assertThrows(ApiException.class, () -> TermsConsent.validate(false, "1.0", false));
        assertThrows(ApiException.class, () -> TermsConsent.validate(true, "0.9", true));
    }
    @Test void recordsServerTimestamp() {
        var user = new ObjectMapper().createObjectNode();
        TermsConsent.validate(true, "1.0", true);
        TermsConsent.record(user, true, "1.0");
        assertTrue(user.path("termsAccepted").asBoolean());
        assertEquals("1.0", user.path("termsVersion").asText());
        assertDoesNotThrow(() -> java.time.Instant.parse(user.path("termsAcceptedAt").asText()));
    }
}
