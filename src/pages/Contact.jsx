import { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // success show
    setSuccess(true);

    // form reset
    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });

    // auto hide success
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div className="bg-gray-100 py-10 px-4 min-h-screen">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-700 mb-6 border-b pb-2">
        CONTACT US
      </h1>

      {/* Form Box */}
      <div className="bg-gray-200 p-8 max-w-4xl mx-auto">

        {/* Success Message */}
        {success && (
          <div className="bg-green-500 text-white p-3 mb-4">
            Message sent successfully ✅
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-4 p-3 border border-gray-300 outline-none"
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-4 p-3 border border-gray-300 outline-none"
            required
          />

          {/* Subject */}
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            className="w-full mb-4 p-3 border border-gray-300 outline-none"
            required
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Message"
            rows="8"
            value={form.message}
            onChange={handleChange}
            className="w-full mb-6 p-3 border border-gray-300 outline-none"
            required
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="bg-yellow-400 px-6 py-3 font-semibold hover:bg-yellow-500"
          >
            Send Message
          </button>

        </form>
      </div>
    </div>
  );
};

export default ContactForm;