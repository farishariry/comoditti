import { useState } from 'react';
import { useForm, router, Link, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

export default function ProfileEdit({ mustVerifyEmail, status }) {
    const { auth } = usePage().props;
    const user = auth.user;

    return (
        <MainLayout>
            <div className="min-h-screen px-6 py-24" style={{ backgroundColor: '#FFF4D7' }}>
                <div className="max-w-2xl mx-auto">
                    <div className="flex justify-between items-center mb-10">
                        <h1 className="text-4xl font-bold" style={{ color: '#2D4800' }}>My Profile</h1>
                        <button
                            onClick={() => router.post('/logout')}
                            className="px-5 py-2 rounded-full text-sm font-semibold"
                            style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                        >
                            Logout
                        </button>
                    </div>

                    <div className="flex flex-col gap-6">
                        <UpdateProfileForm user={user} mustVerifyEmail={mustVerifyEmail} status={status} />
                        <UpdatePasswordForm />
                        <DeleteAccountForm />
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

function UpdateProfileForm({ user, mustVerifyEmail, status }) {
    const { data, setData, patch, processing, errors } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <div className="rounded-3xl p-8" style={{ backgroundColor: '#2D4800' }}>
            <h2 className="text-xl font-bold mb-6" style={{ color: '#FFF4D7' }}>Profile Information</h2>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Name</label>
                    <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                    />
                    {errors.name && <p className="text-red-300 text-xs">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Email</label>
                    <input
                        type="email"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        value={data.email}
                        onChange={e => setData('email', e.target.value)}
                    />
                    {errors.email && <p className="text-red-300 text-xs">{errors.email}</p>}
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <p className="text-sm text-yellow-300">
                        Your email is unverified.
                    </p>
                )}

                {status === 'profile-updated' && (
                    <p className="text-sm text-green-300">Profile updated successfully.</p>
                )}

                <div className="flex justify-end mt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-8 py-3 rounded-full font-bold text-sm disabled:opacity-50"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                    >
                        {processing ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
}

function UpdatePasswordForm() {
    const { data, setData, put, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('password.update'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <div className="rounded-3xl p-8" style={{ backgroundColor: '#436C00' }}>
            <h2 className="text-xl font-bold mb-6" style={{ color: '#FFF4D7' }}>Update Password</h2>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Current Password</label>
                    <input
                        type="password"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        value={data.current_password}
                        onChange={e => setData('current_password', e.target.value)}
                        placeholder="••••••••"
                    />
                    {errors.current_password && <p className="text-red-300 text-xs">{errors.current_password}</p>}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>New Password</label>
                    <input
                        type="password"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        value={data.password}
                        onChange={e => setData('password', e.target.value)}
                        placeholder="Min. 8 characters"
                    />
                    {errors.password && <p className="text-red-300 text-xs">{errors.password}</p>}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Confirm New Password</label>
                    <input
                        type="password"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        value={data.password_confirmation}
                        onChange={e => setData('password_confirmation', e.target.value)}
                        placeholder="Repeat new password"
                    />
                </div>

                {errors.updatePassword && (
                    <p className="text-red-300 text-xs">{errors.updatePassword}</p>
                )}

                <div className="flex justify-end mt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-8 py-3 rounded-full font-bold text-sm disabled:opacity-50"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                    >
                        {processing ? 'Updating...' : 'Update Password'}
                    </button>
                </div>
            </form>
        </div>
    );
}

function DeleteAccountForm() {
    const [confirm, setConfirm] = useState(false);
    const { data, setData, delete: destroy, processing } = useForm({ password: '' });

    const submit = (e) => {
        e.preventDefault();
        destroy(route('profile.destroy'));
    };

    return (
        <div className="rounded-3xl p-8" style={{ backgroundColor: '#FFF4D7', border: '2px solid #c0392b' }}>
            <h2 className="text-xl font-bold mb-2" style={{ color: '#c0392b' }}>Delete Account</h2>
            <p className="text-sm opacity-60 mb-6" style={{ color: '#2D4800' }}>
                Once your account is deleted, all data will be permanently removed.
            </p>

            {!confirm ? (
                <button
                    onClick={() => setConfirm(true)}
                    className="px-6 py-3 rounded-full font-bold text-sm"
                    style={{ backgroundColor: '#c0392b', color: '#fff' }}
                >
                    Delete Account
                </button>
            ) : (
                <form onSubmit={submit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold" style={{ color: '#2D4800' }}>
                            Enter your password to confirm
                        </label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                            style={{ backgroundColor: '#f0ebe0', color: '#2D4800' }}
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            placeholder="Your password"
                        />
                    </div>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={() => setConfirm(false)}
                            className="px-6 py-3 rounded-full text-sm font-semibold opacity-60"
                            style={{ color: '#2D4800' }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-3 rounded-full font-bold text-sm"
                            style={{ backgroundColor: '#c0392b', color: '#fff' }}
                        >
                            {processing ? 'Deleting...' : 'Confirm Delete'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}