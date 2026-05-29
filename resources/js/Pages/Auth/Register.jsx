import { useEffect } from 'react';
import { useForm, Link, Head } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => reset('password', 'password_confirmation');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: '#2D4800' }}>
            <Head title="Register" />
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <Link href="/" className="text-4xl" style={{ fontFamily: 'Barriecito, cursive', color: '#FFF4D7' }}>
                        COMODITTI
                    </Link>
                    <p className="mt-2 text-sm opacity-60" style={{ color: '#FFF4D7' }}>
                        Create your account
                    </p>
                </div>

                <div className="rounded-3xl p-8" style={{ backgroundColor: '#436C00' }}>
                    <form onSubmit={submit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Full Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                placeholder="Your name"
                                autoComplete="name"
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
                                placeholder="Min. 8 characters"
                                autoComplete="new-password"
                            />
                            {errors.password && <p className="text-red-300 text-xs">{errors.password}</p>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>Confirm Password</label>
                            <input
                                type="password"
                                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                value={data.password_confirmation}
                                onChange={e => setData('password_confirmation', e.target.value)}
                                placeholder="Repeat password"
                                autoComplete="new-password"
                            />
                            {errors.password_confirmation && <p className="text-red-300 text-xs">{errors.password_confirmation}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3 rounded-full font-bold text-sm disabled:opacity-50 mt-2"
                            style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        >
                            {processing ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-sm opacity-70" style={{ color: '#FFF4D7' }}>
                        Already have an account?{' '}
                        <Link href={route('login')} className="font-semibold opacity-100 hover:underline" style={{ color: '#FFF4D7' }}>
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}