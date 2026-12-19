import React from "react";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { useForgotPasswordFlow } from "@/features/auth/hooks/useForgotPasswordFlow";
import { PasswordRecoveryLayout } from "@/features/auth/components/PasswordRecoveryLayout";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { ForgotPasswordSentState } from "@/features/auth/components/ForgotPasswordSentState";

export const ForgotPasswordContainer: React.FC = () => {
  const flow = useForgotPasswordFlow();

  return (
    <>
      <Seo
        title="Lupa Password"
        description="Minta tautan reset password untuk akun Teratur.Id Anda."
        path={ROUTES.AUTH.FORGOT_PASSWORD}
        noIndex
      />
      <PasswordRecoveryLayout>
        {flow.sentEmail ? (
          <ForgotPasswordSentState
            email={flow.sentEmail}
            loading={flow.isSending}
            onResend={flow.handleResend}
            onChangeEmail={flow.handleChangeEmail}
          />
        ) : (
          <ForgotPasswordForm
            email={flow.email}
            error={flow.emailError}
            loading={flow.isSending}
            onEmailChange={flow.handleEmailChange}
            onSubmit={flow.handleSubmit}
          />
        )}
      </PasswordRecoveryLayout>
    </>
  );
};
