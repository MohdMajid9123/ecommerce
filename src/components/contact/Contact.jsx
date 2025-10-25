import React, { useEffect, useState } from "react";
import { FaTwitter, FaFacebook, FaInstagramSquare } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const courseData = {
  "fire-and-safety": [
    { value: "adis", label: "ADIS" },
    { value: "nebosh", label: "NEBOSH" },
    { value: "osha", label: "OSHA" },
    { value: "iosh", label: "IOSH" },
    {
      value: "othm-level-6",
      label:
        "OTHM Level 6 (Organization for Tourism and Hospitality Management)",
    },
    {
      value: "diploma-fire-industrial-safety-management",
      label: "Diploma in Fire and Industrial Safety Management",
    },
    { value: "certificate-scaffold", label: "Certificate in Scaffold" },
    {
      value: "certificate-fire-prevention-techniques",
      label: "Certificate in Fire Prevention Techniques",
    },
    {
      value: "certificate-basic-first-aid-cpr",
      label: "Certificate in Basic First Aid and CPR",
    },
    {
      value: "certificate-confined-space",
      label: "Certificate in Confined Space",
    },
    { value: "lead-auditor", label: "Lead Auditor" },
    { value: "iso-45001", label: "ISO 45001" },
    { value: "iso-14001", label: "ISO 14001" },
    { value: "iso-9001", label: "ISO 9001" },
    { value: "bss", label: "BSS" },
    {
      value: "diploma-fire-safety-management",
      label: "Diploma Fire And Safety Management",
    },
    {
      value: "diploma-industry-safety-fire",
      label: "Diploma / Industry Safety and Fire",
    },
    {
      value: "mba-fire-safety-management",
      label: "MBA Fire And Safety Management",
    },
    {
      value: "e-mba-fire-safety-management",
      label: "E-MBA Fire And Safety Management",
    },
    {
      value: "pg-diploma-fire-safety-management",
      label: "PG Diploma Fire And Safety Management",
    },
    {
      value: "bsc-honours-fire-safety-hazard-management",
      label: "B.Sc (Honours) / Fire Safety & Hazard Management (FSHM)",
    },
    {
      value: "bsc-honours-industry-safety-fire",
      label: "B.Sc (Honours) / Industry Safety and Fire",
    },
    {
      value: "bsc-honours-health-safety-environment",
      label: "B.Sc (Honours) / Health Safety and Environment",
    },
    {
      value: "msc-honours-fire-safety-hazard-management",
      label: "M.Sc (Honours) / Fire Safety & Hazard Management (FSHM)",
    },
    {
      value: "msc-honours-industry-safety-fire",
      label: "M.Sc (Honours) / Industry Safety and Fire",
    },
    {
      value: "msc-honours-health-safety-environment",
      label: "M.Sc (Honours) / Health Safety and Environment",
    },
  ],
  automobile: [
    { value: "obd-technician", label: "OBD Technician" },
    { value: "engine-technician", label: "Engine Technician" },
    // Add other automobile courses here
  ],
  "teacher-training": [
    { value: "ntt", label: "NTT (Nursery Teacher Training)" },
    // Add other teacher training courses here
  ],
  "art-and-craft": [
    { value: "jewelry-designing", label: "Jewelry Designing" },
    // Add other art and craft courses here
  ],
};

// --- Contact Info Data ---
const contactInfo = {
  headOffice: {
    address: "Near Don Bosco School, Post-Lalbagh, Bibi Pakar, Darbhanga",
  },
  branchOffices: [
    "1. The Safety Academy, Arman Market, Khirma Pathra, Darbhanga",
    "2. CADD Center, Shivdhara, Darbhanga",
    "3. Shiksha, Sant Ghat Road, Naya Tola, Near Hanuman Mandir, Opposite utsav Banquite,Hall Bettiah",
  ],
  phones: ["+91 76 54 00 06 16", "+91 94 31 61 00 98"],
  email: "imamtanweeroct@gmail.com",
  socialLinks: [
    { name: "Facebook", icon: FaFacebook, href: "#" },
    { name: "Twitter", icon: FaTwitter, href: "#" },
    { name: "Instagram", icon: FaInstagramSquare, href: "#" },
  ],
  mapLocation: {
    address: "Near Don Bosco School, Post-Lalbagh, Bibi Pakar, Darbhanga.",
    zipCode: "846004",
    // Replace this with your actual Google Maps embed URL
    // You can get this by going to Google Maps, finding your location,
    // clicking "Share" -> "Embed a map" -> "Copy HTML"
    embedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2215.3291310898603!2d85.89087417265802!3d26.13684359300736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39edb9aace8b4ce7%3A0x8e3bcb7bfabec277!2sDon%20Bosco%20School!5e1!3m2!1sen!2sin!4v1748872505978!5m2!1sen!2sin",
  },
};

const Contact = () => {
  // State for form fields
  const [formData, setFormData] = useState({
    fullName: "",
    department: "",
    course: "",
    mobile: "",
    email: "",
    consent: false,
  });

  // State for filtered courses (for dependent dropdown)
  const [filteredCourses, setFilteredCourses] = useState([]);

  // AOS Initialization
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true, // Animate only once
      easing: "ease-in-out",
    });
  }, []);

  // Handle changes in form inputs
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));

    // Logic for dependent dropdown
    if (id === "department") {
      if (value && courseData[value]) {
        setFilteredCourses(courseData[value]);
        // Reset selected course when department changes
        setFormData((prev) => ({ ...prev, course: "" }));
      } else {
        setFilteredCourses([]);
        setFormData((prev) => ({ ...prev, course: "" }));
      }
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    // Here you would typically send this data to a server (e.g., using fetch or Axios)
    alert("Thank you for your enquiry! We will get back to you soon.");
    // Optionally reset form
    setFormData({
      fullName: "",
      department: "",
      course: "",
      mobile: "",
      email: "",
      consent: false,
    });
    setFilteredCourses([]); // Clear filtered courses on submit
  };

  return (
    <section className="py-16 bg-gray-50" aria-labelledby="contact-heading">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2
          id="contact-heading"
          className="text-4xl font-extrabold text-blue-800 text-center mb-10 md:mb-14"
          data-aos="fade-up"
        >
          Get In <span className="text-indigo-600">Touch</span>
          <div className="w-32 mx-auto my-4 h-1 bg-yellow-500 rounded-full"></div>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Contact Info */}
          <div data-aos="fade-right">
            <h3 className="text-3xl font-bold text-blue-800 mb-6">
              Our Offices & Contacts
            </h3>
            {/* Head Office */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-blue-800 mb-2">
                Head Office
              </h4>
              <p className="text-gray-700">{contactInfo.headOffice.address}</p>
            </div>

            {/* Branch Offices */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-blue-800 mb-2">
                Branch Offices
              </h4>
              <ul className="space-y-2 text-gray-700">
                {contactInfo.branchOffices.map((branch, index) => (
                  <li key={index}>{branch}</li>
                ))}
              </ul>
            </div>

            {/* Phone Numbers */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-blue-800 mb-2">
                Phone:
              </h4>
              <div className="space-y-1 text-gray-700">
                {contactInfo.phones.map((phone, index) => (
                  <p key={index}>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="hover:text-blue-600 transition"
                    >
                      {phone}
                    </a>
                  </p>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-blue-800 mb-2">
                Email:
              </h4>
              <p className="text-gray-700">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-blue-600 transition"
                >
                  {contactInfo.email}
                </a>
              </p>
            </div>

            {/* Follow Us */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-blue-800 mb-4">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                {contactInfo.socialLinks.map((link) => {
                  const Icon = link.icon; // Component from react-icons
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      aria-label={`Follow us on ${link.name}`}
                      target="_blank"
                      rel="noopener noreferrer" // Essential for security with target="_blank"
                      className="bg-blue-100 text-blue-800 p-3 rounded-full hover:bg-blue-200 hover:text-blue-900 transition duration-300 transform hover:scale-110"
                    >
                      <Icon className="text-xl" /> {/* Adjust icon size */}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Map Placeholder/Location */}
            <div className="mb-0">
              {" "}
              {/* Adjusted margin bottom */}
              <h4 className="text-xl font-semibold text-blue-800 mb-2">
                Location
              </h4>
              <p className="text-gray-700 mb-1">
                {contactInfo.mapLocation.address}
              </p>
              <p className="text-gray-700">{contactInfo.mapLocation.zipCode}</p>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div
            className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-100" // Enhanced styling
            data-aos="fade-left"
          >
            <h3 className="text-3xl font-bold text-blue-800 mb-6">
              Enquire Now
            </h3>
            <h4 className="text-xl font-semibold text-gray-800 mb-6">
              Admissions 2025-26
            </h4>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name*
                </label>
                <input
                  type="text"
                  id="fullName"
                  placeholder="Enter Full Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="mobile"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Mobile No.*
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-l-md">
                    +91
                  </span>
                  <input
                    type="tel"
                    id="mobile"
                    placeholder="Mobile No."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                </div>
              </div>
              {/* Email ID */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email ID
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Email ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {/* Department Section */}
              <div>
                <label
                  htmlFor="department"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Department*
                </label>
                <select
                  id="department"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select Department
                  </option>
                  {/* Values must match keys in courseData */}
                  <option value="fire-and-safety">Fire and Safety</option>
                  <option value="automobile">Automobile Technician</option>
                  <option value="teacher-training">Teacher Training</option>
                  <option value="art-and-craft">Art and Craft</option>
                </select>
              </div>
              {/* Course Section (Dependent Dropdown) */}
              <div>
                <label
                  htmlFor="course"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Course*
                </label>
                <select
                  id="course"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                  disabled={!formData.department}
                  value={formData.course}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    {formData.department
                      ? "Select Course"
                      : "Select Department First"}
                  </option>
                  {filteredCourses.map((course) => (
                    <option key={course.value} value={course.value}>
                      {course.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Consent Checkbox */}
              <div className="flex items-start">
                <input
                  id="consent"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                  checked={formData.consent} // Use checked for checkboxes
                  onChange={handleChange}
                />
                <label htmlFor="consent" className="ml-3 text-sm text-gray-700">
                  * I agree to receive information via Email, SMS and WhatsApp.
                  This consent overrides any DND registration.
                </label>
              </div>
              {/* Buttons */}
              <div className="flex justify-between items-center pt-4">
                <a
                  href="#" // Replace with actual login page URL
                  className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                >
                  EXISTING USER? LOGIN
                </a>
                <button
                  type="submit"
                  className="cursor-pointer bg-blue-800 hover:bg-blue-900 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg" // Enhanced button styling
                >
                  REGISTER NOW
                </button>
              </div>
            </form>
          </div>
        </div>
        {/* Map Section */}
        <div
          className="bg-gray-200 h-60 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow-lg mt-12" // Increased height and added shadows
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <iframe
            src={contactInfo.mapLocation.embedSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }} // Remove default iframe border
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="RISE Office Location" // Add a title for accessibility
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
