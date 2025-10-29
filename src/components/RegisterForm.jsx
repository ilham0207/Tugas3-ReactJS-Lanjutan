import { useState } from "react";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = "Nama wajib diisi";
    if (!formData.email.trim()) newErrors.email = "Email wajib diisi";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Format email tidak valid";
    if (!formData.username.trim()) newErrors.username = "Username wajib diisi";
    if (!formData.password.trim()) newErrors.password = "Password wajib diisi";
    else if (formData.password.length < 6)
      newErrors.password = "Password minimal 6 karakter";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const valErrors = validate();
    setErrors(valErrors);
    if (Object.keys(valErrors).length === 0) {
      setSuccess(true);
      console.log("Data registrasi:", formData);
      setFormData({ nama: "", email: "", username: "", password: "" });
      setTimeout(() => setSuccess(false), 3000); // pesan sukses hilang otomatis
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-white/40 transition-transform duration-500 hover:scale-[1.02]">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6 drop-shadow-sm">
        Form Registrasi
      </h2>

      {success && (
        <div className="animate-fade-in bg-green-100 text-green-800 font-medium p-3 rounded-lg mb-4 text-center border border-green-300 shadow-sm">
          ✅ Registrasi Berhasil!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Input Group */}
        {[
          { label: "Nama Lengkap", name: "nama", type: "text" },
          { label: "Email", name: "email", type: "email" },
          { label: "Username", name: "username", type: "text" },
          { label: "Password", name: "password", type: "password" },
        ].map(({ label, name, type }) => (
          <div key={name}>
            <label className="block mb-1 font-semibold text-gray-700">
              {label}
            </label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              placeholder={`Masukkan ${label.toLowerCase()}`}
              className={`w-full border ${
                errors[name] ? "border-red-500" : "border-gray-300"
              } rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition-all duration-300 bg-white/70`}
            />
            {errors[name] && (
              <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
            )}
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-lg transition-all duration-300 active:scale-[0.98]"
        >
          Daftar
        </button>
      </form>

      <p className="text-sm text-center text-gray-600 mt-6">
        Sudah punya akun?{" "}
        <a
          href="#"
          className="text-blue-600 font-semibold hover:underline hover:text-indigo-600 transition-colors"
        >
          Masuk di sini
        </a>
      </p>
    </div>
  );
}
