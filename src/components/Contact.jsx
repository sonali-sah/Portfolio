export default function Contact() {
  return (
    <section id="contact" className="py-20 text-center px-4">
      <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Contact Me</h2>
      <p className="text-lg mb-6 text-gray-700 dark:text-gray-300">
       Email: sonaliraj64846@gmail.com | Phone: +91 7004307927
       </p>
       <a
       href="mailto:sonaliraj64846@gmail.com?subject=Job%20Opportunity&body=Hello%20Sonali,"
       className="px-10 py-4 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition-shadow shadow-lg"
       >
      Send Email
      </a>
    </section>
 
  );
}
