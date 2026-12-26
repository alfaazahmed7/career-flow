"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { FiLogOut, FiTrash2 } from "react-icons/fi";
import type { SettingsProfile } from "@/types/setting.type";
import {
    changePasswordAction,
    deleteAccountAction,
    logoutAction,
    updateProfileAction,
} from "@/app/dashboard/settings/actions";
import SettingsHeader from "./settings-header";
import ProfileSettings from "./profile-settings";
import PasswordSettings from "./password-settings";
import AccountSettings from "./account-settings";
import { DeleteAccountModal } from "./delete-account-modal";
import { useRouter } from "next/navigation";
export default function SettingsContent({ initialProfile }: { initialProfile: SettingsProfile }) {
    const [profile, setProfile] = useState<SettingsProfile>(initialProfile);
    const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const router = useRouter();

    const handleUpdateProfile = async (data: { name: string; email: string }): Promise<void> => {
        setIsUpdatingProfile(true);
        try {
            const result = await updateProfileAction(data);
            if (result.success) {
                setProfile((current) => ({
                    ...current,
                    name: result.profile?.name ?? data.name.trim(),
                    email: result.profile?.email ?? data.email.trim().toLowerCase(),
                }));
                toast.success(result.message || "Profile updated successfully.");
            } else {
                toast.error(result.message || "Failed to update profile. Please try again.");
            }
        } catch {
            toast.error("Failed to update profile. Please try again.");
        } finally {
            setIsUpdatingProfile(false);
        }
    };

    const handleChangePassword = async (data: {
        currentPassword: string;
        newPassword: string;
    }): Promise<void> => {
        setIsChangingPassword(true);
        try {
            const result = await changePasswordAction(data);
            if (result.success) {
                toast.success(result.message || "Password changed successfully.");
            } else {
                toast.error(result.message || "Failed to change password. Please try again.");
            }
        } catch {
            toast.error("Failed to change password. Please try again.");
        } finally {
            setIsChangingPassword(false);
        }
    };

    const handleLogout = async (): Promise<void> => {
        setIsLoggingOut(true);
        try {
            const result = await logoutAction();
            if (result.success) {
                toast.success('Logout successful');
                router.push('/sign-in');
            }
            else {
                toast.error('Failed to logout');
            }
        } catch {
            setIsLoggingOut(false);
            toast.error("Failed to log out. Please try again.");
        }
    };

    const handleDeleteAccount = async (currentPassword: string): Promise<void> => {
        setIsDeletingAccount(true);
        try {
            const result = await deleteAccountAction({ currentPassword });
            if (result.success) {
                toast.success(`${result.message}` || 'Account deleted successfully');
                router.push('/sign-in');
                setIsDeletingAccount(false);
            }
            else {
                toast.error(`${result.message}` || "Failed to delete account. Please try again.");
                setIsDeletingAccount(false);
            }
        } catch {
            toast.error("Failed to delete account. Please try again.");
            setIsDeletingAccount(false);
        } finally {
            setIsDeletingAccount(false);
        }
    };

    return (
        <div className="space-y-6">
            <SettingsHeader />

            <ProfileSettings
                profile={profile}
                onUpdate={handleUpdateProfile}
                isLoading={isUpdatingProfile}
            />

            <PasswordSettings
                onChangePassword={handleChangePassword}
                isLoading={isChangingPassword}
            />

            <AccountSettings profile={profile} />

            <section className="rounded-xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">Account Actions</h2>
                        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                            Manage your session and sign out of CareerFlow.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-transparent px-4 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:hover:bg-white/5 cursor-pointer"
                    >
                        <FiLogOut className="h-4 w-4" />
                        {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </section>

            <section className="rounded-xl border border-black/10 bg-white/60 p-5 shadow-sm dark:border-white/10 dark:bg-[#151a23] sm:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight text-red-700 dark:text-red-400">Danger Zone</h2>
                        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                            Permanent account actions. These cannot be undone.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowDeleteModal(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-transparent px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-400/20 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:text-red-400 cursor-pointer"
                    >
                        <FiTrash2 className="h-4 w-4" /> Delete Account
                    </button>
                </div>
            </section>

            {showDeleteModal && (
                <DeleteAccountModal
                    isLoading={isDeletingAccount}
                    onConfirm={handleDeleteAccount}
                    onClose={() => setShowDeleteModal(false)}
                />
            )}
        </div>
    );
}
