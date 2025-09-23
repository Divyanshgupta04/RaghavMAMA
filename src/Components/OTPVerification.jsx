import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ProductsData } from '../context/Context';
import { 
  Mail, 
  ArrowRight,
  Shield,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import { toast } from 'react-hot-toast';

function OTPVerification() {
  const { isDarkMode } = useContext(ProductsData);
  const location = useLocation();
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  // Get email and other data from navigation state
  const { email, name, fromSignUp } = location.state || {};

  useEffect(() => {
    // Redirect if no email provided
    if (!email) {
      navigate('/signin');
      return;
    }

    // Start countdown timer
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [email, navigate]);

  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    
    // Handle paste
    if (e.key === 'v' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      navigator.clipboard.readText().then(text => {
        const digits = text.replace(/\D/g, '').slice(0, 5);
        const newOtp = [...otp];
        for (let i = 0; i < digits.length && i < 5; i++) {
          newOtp[i] = digits[i];
        }
        setOtp(newOtp);
        
        // Focus the next empty input or the last one
        const nextIndex = Math.min(digits.length, 4);
        inputRefs.current[nextIndex]?.focus();
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const otpString = otp.join('');
    if (otpString.length !== 5) {
      setError('Please enter all 5 digits');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulate API call to verify OTP
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, accept "12345" as valid OTP
      if (otpString === '12345') {
        toast.success('Email verified successfully!');
        
        if (fromSignUp) {
          navigate('/signin', { 
            state: { message: 'Account created successfully! Please sign in.' }
          });
        } else {
          navigate('/dashboard');
        }
      } else {
        setError('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResendLoading(true);
    setError('');
    
    try {
      // Simulate API call to resend OTP
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('New OTP sent to your email!');
      setTimer(60);
      setCanResend(false);
      
      // Restart timer
      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true);
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!email) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto h-16 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg"
          >
            <Mail className="h-8 w-8 text-white" />
          </motion.div>
          <h2 className={`mt-6 text-3xl font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Verify Your Email
          </h2>
          <p className={`mt-2 text-sm ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            We've sent a 5-digit code to{' '}
            <span className="font-medium text-gradient">{email}</span>
          </p>
        </div>

        {/* Form */}
        <motion.form 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`mt-8 p-8 rounded-2xl shadow-xl ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}
          onSubmit={handleSubmit}
        >
          <div className="space-y-6">
            {/* OTP Input */}
            <div>
              <label className={`block text-sm font-medium mb-4 text-center ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Enter Verification Code
              </label>
              
              <div className="flex justify-center gap-3">
                {otp.map((digit, index) => (
                  <motion.input
                    key={index}
                    ref={el => inputRefs.current[index] = el}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className={`w-12 h-12 text-center text-lg font-bold rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      error
                        ? 'border-red-500 bg-red-50'
                        : digit
                          ? 'border-blue-500 bg-blue-50'
                          : isDarkMode
                            ? 'border-gray-600 bg-gray-700 text-white'
                            : 'border-gray-300 bg-white text-gray-900'
                    }`}
                    whileFocus={{ scale: 1.05 }}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  />
                ))}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 rounded-lg bg-red-100 border border-red-300"
              >
                <AlertCircle className="h-4 w-4 text-red-600" />
                <p className="text-sm text-red-700">{error}</p>
              </motion.div>
            )}

            {/* Timer */}
            <div className="text-center">
              <div className={`flex items-center justify-center gap-2 text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <Clock className="h-4 w-4" />
                {canResend ? (
                  <span>You can now request a new code</span>
                ) : (
                  <span>Resend code in {formatTime(timer)}</span>
                )}
              </div>
            </div>

            {/* Resend Button */}
            <div className="text-center">
              <motion.button
                type="button"
                onClick={handleResendOtp}
                disabled={!canResend || resendLoading}
                whileHover={{ scale: canResend ? 1.02 : 1 }}
                whileTap={{ scale: canResend ? 0.98 : 1 }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  canResend && !resendLoading
                    ? 'text-gradient hover:underline'
                    : isDarkMode
                      ? 'text-gray-600 cursor-not-allowed'
                      : 'text-gray-400 cursor-not-allowed'
                }`}
              >
                {resendLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    Resend Code
                  </>
                )}
              </motion.button>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading || otp.join('').length !== 5}
              whileHover={{ scale: (!loading && otp.join('').length === 5) ? 1.02 : 1 }}
              whileTap={{ scale: (!loading && otp.join('').length === 5) ? 0.98 : 1 }}
              className={`w-full btn-primary py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                loading || otp.join('').length !== 5 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  Verify Email
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </motion.button>
          </div>
        </motion.form>

        {/* Security Notice */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className={`mt-6 p-4 rounded-lg border ${
            isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-blue-50 border-blue-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <Shield className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
              isDarkMode ? 'text-blue-400' : 'text-blue-600'
            }`} />
            <div>
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-300' : 'text-blue-700'
              }`}>
                <strong>Security Tip:</strong> The verification code expires in 10 minutes. 
                Never share this code with anyone.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            to="/signin"
            className={`text-sm ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'} hover:underline`}
          >
            ← Back to Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default OTPVerification;
