import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "react-i18next";
import { useProfile } from "@/hooks/useProfile";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { Loader2 } from "lucide-react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { user, userRole, signOut, isLoading: authLoading, isOnboardingComplete } = useAuth();
  const router = useRouter();
  const { displayName, avatarUrl, verificationStatus, isLoading: isLoadingProfile } = useProfile();

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.push("/auth");
      return;
    }

    if (userRole && userRole !== "admin" && userRole !== "super_admin" && !isOnboardingComplete) {
      if (userRole === "professional") {
        router.push("/onboarding/professional");
      } else if (userRole === "clinic") {
        router.push("/onboarding/clinic");
      }
    }
  }, [user, userRole, authLoading, isOnboardingComplete, router]); // Changed 'navigate' to 'router'

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  const getDashboardType = (): "professional" | "clinic" | "admin" => {
    if (userRole === "admin" || userRole === "super_admin") return "admin";
    if (userRole === "clinic") return "clinic";
    return "professional";
  };

  if (authLoading || isLoadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <DashboardHeader
        type={getDashboardType()}
        onSignOut={handleSignOut}
        avatarUrl={avatarUrl}
        name={displayName}
        verificationStatus={verificationStatus}
      />
      <main className="pb-20 md:pb-0">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
