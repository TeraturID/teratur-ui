import React from "react";
import { Seo } from "@/shared/ui/Seo";
import { ROUTES } from "@/shared/constants/routes";
import { useResetPasswordForm } from "@/features/auth/hooks/useResetPasswordForm";
import { PasswordRecoveryLayout } from "@/features/auth/components/PasswordRecoveryLayout";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { ResetPasswordInvalidState } from "@/features/auth/components/ResetPasswordInvalidState";

export const ResetPasswordContainer: React.FC = () => {
  const form = useResetPasswordForm();

  return (
    <>
      <Seo
        title="Buat Password Baru"
        description="Buat password baru untuk akun Teratur.Id Anda melalui tautan reset password."
        path={ROUTES.AUTH.RESET_PASSWORD}
        noIndex
      />
      <PasswordRecoveryLayout>
        {form.tokenError ? (
          <ResetPasswordInvalidState message={form.tokenError} />
        ) : (
          <ResetPasswordForm
            password={form.password}
            confirmPassword={form.confirmPassword}
            passwordError={form.passwordError}
            confirmError={form.confirmError}
            confirmHelper={form.confirmHelper}
            formError={form.formError}
            showPassword={form.showPassword}
            showConfirmPassword={form.showConfirmPassword}
            loading={form.isResettingPassword}
            onPasswordChange={form.handlePasswordChange}
            onConfirmPasswordChange={form.handleConfirmPasswordChange}
            onTogglePassword={() => form.setShowPassword((visible) => !visible)}
            onToggleConfirmPassword={() =>
              form.setShowConfirmPassword((visible) => !visible)
            }
            onSubmit={form.handleSubmit}
          />
        )}
      </PasswordRecoveryLayout>
    </>
  );
};
