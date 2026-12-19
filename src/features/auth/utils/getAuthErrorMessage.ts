export const getAuthErrorMessage = (err: unknown, fallback: string): string => {
  const error = err as {
    response?: { data?: { error?: { message?: string } } };
    message?: string;
  };
  return error?.response?.data?.error?.message || error?.message || fallback;
};
