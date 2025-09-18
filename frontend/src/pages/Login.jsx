import React, { useState } from 'react';

const Login = () => {
  const [state, setState] = useState('Sign Up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = (e) => {
    e.preventDefault();

    if (state === 'Sign Up') {
      console.log('Creating account:', { name, email, password });
      alert('Account created successfully!');
    } else {
      console.log('Logging in with:', { email, password });
      alert('Logged in!');
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen flex items-center justify-center"
    >
      <div className="bg-white shadow-md p-6 rounded-md w-full max-w-md">
        <p className="text-2xl font-semibold mb-2">
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </p>
        <p className="text-sm text-gray-600 mb-4">
          Please {state === 'Sign Up' ? 'sign up' : 'log in'} to book appointment
        </p>

        {/* Full Name input - only for Sign Up */}
        {state === 'Sign Up' && (
          <div className="w-full mb-4">
            <p className="mb-1">Full Name</p>
            <input
              className="border border-zinc-300 rounded w-full p-2"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        {/* Email */}
        <div className="w-full mb-4">
          <p className="mb-1">Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="w-full mb-4">
          <p className="mb-1">Password</p>
          <input
            className="border border-zinc-300 rounded w-full p-2"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          className="bg-primary text-white w-full py-2 rounded-md text-base"
          type="submit"
        >
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </button>

        {/* Toggle login/signup */}
        <div className="mt-4 text-sm text-center">
          {state === 'Sign Up' ? (
            <p>
              Already have an account?{' '}
              <span
                className="text-blue-600 cursor-pointer underline"
                onClick={() => setState('Login')}
              >
                Login here
              </span>
            </p>
          ) : (
            <p>
              Create a new account?{' '}
              <span
                className="text-blue-600 cursor-pointer underline"
                onClick={() => setState('Sign Up')}
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default Login;
