import { useState } from "react";
import { User, Store, Mail, Lock, UserCircle, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";

export default function RegisterPage() {
  const [isSellerMode, setIsSellerMode] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
  });
  const [showPwd, setShowPwd] = useState(false);
  const [showCPwd, setShowCPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!formData.username) e.username = "Username is required";
    if (!formData.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      e.email = "Enter a valid email";
    if (!formData.firstName) e.firstName = "First name is required";
    if (!formData.lastName) e.lastName = "Last name is required";
    if (!formData.password) e.password = "Password is required";
    else if (formData.password.length < 6) e.password = "Min 6 characters";
    if (!formData.confirmPassword) e.confirmPassword = "Confirm your password";
    else if (formData.confirmPassword !== formData.password)
      e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsLoading(true);
    const url = isSellerMode
      ? "http://localhost:5000/api/auth/seller/register"
      : "http://localhost:5000/api/auth/user/register";
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          fullname: {
            firstName: formData.firstName,
            lastName: formData.lastName,
          },
          password: formData.password,
          role: isSellerMode ? "seller" : "user",
        }),
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));
      setIsLoading(false);
      if (res.ok) {
        alert(data.message || "Registration successful!");
        navigate(isSellerMode ? "/sellerdash" : "/home");
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (err) {
      setIsLoading(false);
      alert("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f10] text-gray-100">
      {/* <Navbar /> */}
      <div className="w-full max-w-2xl mx-auto p-4 pb-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ff6a00] rounded-2xl mb-4">
            <span className="text-white font-bold text-xl">join</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-gray-400">Join our platform today</p>
        </div>

        <div className="bg-[#141418] rounded-2xl shadow-xl p-8 border border-white/10 mb-6">
          <div className="relative bg-[#1a1b1e] rounded-full p-1 mb-8 border border-white/10">
            <div
              className={`absolute top-1 bottom-1 w-1/2 bg-[#ff6a00] rounded-full transition-all duration-300 ease-in-out shadow-lg ${
                isSellerMode ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <div className="relative flex">
              <button
                type="button"
                onClick={() => setIsSellerMode(false)}
                className={`flex-1 flex items-center justify-center py-3 px-4 rounded-full font-medium transition-colors duration-300 ${
                  !isSellerMode
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <User className="w-4 h-4 mr-2" /> User
              </button>
              <button
                type="button"
                onClick={() => setIsSellerMode(true)}
                className={`flex-1 flex items-center justify-center py-3 px-4 rounded-full font-medium transition-colors duration-300 ${
                  isSellerMode
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <Store className="w-4 h-4 mr-2" /> Seller
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Username
              </label>
              <div className="relative">
                <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#1a1b1e] border ${
                    errors.username
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#ff6a00]"
                  } focus:outline-none text-gray-100 placeholder:text-gray-500`}
                  placeholder="Enter your username"
                />
                {errors.username && (
                  <p className="mt-2 text-sm text-red-400">{errors.username}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#1a1b1e] border ${
                    errors.email
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#ff6a00]"
                  } focus:outline-none text-gray-100 placeholder:text-gray-500`}
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1a1b1e] border ${
                    errors.firstName
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#ff6a00]"
                  } focus:outline-none text-gray-100 placeholder:text-gray-500`}
                  placeholder="First name"
                />
                {errors.firstName && (
                  <p className="mt-2 text-sm text-red-400">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1a1b1e] border ${
                    errors.lastName
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#ff6a00]"
                  } focus:outline-none text-gray-100 placeholder:text-gray-500`}
                  placeholder="Last name"
                />
                {errors.lastName && (
                  <p className="mt-2 text-sm text-red-400">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPwd ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-12 py-3 rounded-xl bg-[#1a1b1e] border ${
                    errors.password
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#ff6a00]"
                  } focus:outline-none text-gray-100 placeholder:text-gray-500`}
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPwd ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-400">{errors.password}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showCPwd ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-12 py-3 rounded-xl bg-[#1a1b1e] border ${
                    errors.confirmPassword
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#ff6a00]"
                  } focus:outline-none text-gray-100 placeholder:text-gray-500`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowCPwd((s) => !s)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showCPwd ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-400">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleSubmit}
              className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] shadow-lg ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#ff6a00] hover:bg-[#ff7f22]"
              }`}
            >
              {isLoading
                ? "Creating account..."
                : `Create ${isSellerMode ? "Seller" : "User"} Account`}
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-300">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-[#ff6a00] hover:text-[#ff7f22] font-medium transition-colors"
              >
                Sign in
              </a>
            </p>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-400">
              By creating an account, you agree to our{" "}
              <a href="#" className="text-[#ff6a00] hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-[#ff6a00] hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>

        <div className="bg-[#141418] rounded-xl p-6 border border-white/10">
          <div className="flex items-center mb-3">
            {isSellerMode ? (
              <Store className="w-5 h-5 text-[#ff6a00] mr-2" />
            ) : (
              <User className="w-5 h-5 text-[#ff6a00] mr-2" />
            )}
            <h3 className="font-semibold text-white">
              {isSellerMode
                ? "Seller Account Benefits"
                : "User Account Benefits"}
            </h3>
          </div>
          <ul className="text-sm text-gray-300 space-y-1">
            {isSellerMode ? (
              <>
                <li>• List and sell your products</li>
                <li>• Access to seller dashboard</li>
                <li>• Analytics and sales reports</li>
                <li>• Customer management tools</li>
              </>
            ) : (
              <>
                <li>• Browse and purchase products</li>
                <li>• Save favorites and wishlists</li>
                <li>• Order tracking and history</li>
                <li>• Personalized recommendations</li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
