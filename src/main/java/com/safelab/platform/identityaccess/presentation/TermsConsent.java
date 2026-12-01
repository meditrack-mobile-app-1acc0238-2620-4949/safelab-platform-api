package com.safelab.platform.identityaccess.presentation;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.safelab.platform.shared.domain.ApiException;
import org.springframework.http.HttpStatus;
import java.time.Instant;

/** Server-side version and timestamp. Older clients are allowed during rollout only. */
final class TermsConsent {
    static final String VERSION = "1.0";
    private TermsConsent() {}
    static void validate(Boolean accepted, String version, boolean required) {
        if (!required && accepted == null && version == null) return;
        if (!Boolean.TRUE.equals(accepted) || !VERSION.equals(version))
            throw new ApiException(HttpStatus.BAD_REQUEST, "TERMS_NOT_ACCEPTED", "Accept the current Terms and Conditions (1.0).");
    }
    static void record(ObjectNode user, Boolean accepted, String version) {
        if (Boolean.TRUE.equals(accepted) && VERSION.equals(version)) {
            user.put("termsAccepted", true);
            user.put("termsVersion", VERSION);
            user.put("termsAcceptedAt", Instant.now().toString());
        }
    }
}
