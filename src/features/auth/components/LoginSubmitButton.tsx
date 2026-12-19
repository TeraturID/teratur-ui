import React from "react";
import { ArrowRight } from "lucide-react";
import { Spinner } from "./Spinner";

interface LoginSubmitButtonProps {
  loading: boolean;
  isMobile: boolean;
}

export const LoginSubmitButton: React.FC<LoginSubmitButtonProps> = ({
  loading,
  isMobile,
}) => {
  return (
    <button
      id={isMobile ? "login-submit-mobile" : "login-submit-desktop"}
      type="submit"
      disabled={loading}
      className={
        isMobile
          ? "w-full h-[52px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#84C163] to-[#639F44] hover:from-[#76b355] hover:to-[#568e39] disabled:opacity-70 text-white font-bold text-sm transition-all shadow-lg shadow-[#84C163]/30 active:scale-[0.98]"
          : "w-full flex items-center justify-center gap-2 bg-[#84C163] hover:bg-[#72ad52] disabled:opacity-70 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-[#84C163]/20 hover:shadow-[#84C163]/30 cursor-pointer"
      }
    >
      {loading ? (
        <>
          <Spinner /> Memproses...
        </>
      ) : (
        <>
          Masuk ke Dashboard <ArrowRight className="w-4 h-4" />
        </>
      )}
    </button>
  );
};
