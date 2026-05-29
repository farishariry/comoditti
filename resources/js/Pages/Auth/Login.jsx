import { useEffect } from 'react';
import { useForm, Link, Head } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => reset('password');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: '#2D4800' }}>
            <Head title="Login" />
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <Link href="/" className="text-4xl" style={{ fontFamily: 'Barriecito, cursive', color: '#FFF4D7' }}>
                        COMODITTI
                    </Link>
                    <p className="mt-2 text-sm opacity-60" style={{ color: '#FFF4D7' }}>
                        Sign in to your account
                    </p>
                </div>

                <div className="rounded-3xl p-8" style={{ backgroundColor: '#436C00' }}>
                    {status && (
                        <div className="mb-4 text-sm text-green-300">{status}</div>
                    )}

                    <form onSubmit={submit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Email</label>
                            <input
                                type="email"
                                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                placeholder="you@example.com"
                                autoComplete="username"
                            />
                            {errors.email && <p className="text-red-300 text-xs">{errors.email}</p>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Password</label>
                            <input
                                type="password"
                                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                placeholder="••••••••"
                                autoComplete="current-password"
                            />
                            {errors.password && <p className="text-red-300 text-xs">{errors.password}</p>}
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={e => setData('remember', e.target.checked)}
                                    className="w-4 h-4"
                                />
                                <span className="text-sm" style={{ color: '#FFF4D7' }}>Remember me</span>
                            </label>
                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-sm opacity-70 hover:opacity-100"
                                    style={{ color: '#FFF4D7' }}
                                >
                                    Forgot password?
                                </Link>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3 rounded-full font-bold text-sm disabled:opacity-50 mt-2"
                            style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        >
                            {processing ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-sm opacity-70" style={{ color: '#FFF4D7' }}>
                        Don't have an account?{' '}
                        <Link href={route('register')} className="font-semibold opacity-100 hover:underline" style={{ color: '#FFF4D7' }}>
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}