import { useState } from 'react'
import { TEST_USER } from '../auth/TestUser'
import '../styles/LoginPage.css'

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isOpen, setIsOpen] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault();

        if (username === TEST_USER.username && password === TEST_USER.password) {
            setError('');
            setIsOpen(true);
        } else {
            setError('Invalid username or password');
        }
        setUsername('');
        setPassword('');
        
    }

    return (
        <>
            {isOpen && (
                <div 
                    className="success-message"
                    role="dialog"
                    aria-modal="true"
                    onKeyDown={(e) => e.key === 'Escape' && setIsOpen(false)}
                    tabIndex={-1}
                >
                    <div className="modal">
                        <p>Login Successful!</p>
                        <button onClick={() => setIsOpen(false)}>Close</button>
                    </div>
                </div>
            )}
            <div className='login-shell'>
                <div className="login-container">
                    <h2>Login</h2>
                    <form className="login-form" onSubmit={handleSubmit} autoComplete='off'>
                        <div className="form-group">
                            <label htmlFor="username">Username:</label>
                            <input 
                                type="text"
                                id="username" 
                                name="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password:</label>
                            <input 
                                type="password" 
                                id="password" 
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {error && <p className="error-text">{error}</p>}
                        <button type="submit">Login</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default LoginPage