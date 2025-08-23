import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white font-sans">
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-4"
        >
          Артем Татанов
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-2xl text-gray-300"
        >
          QA Engineer
        </motion.h2>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-semibold mb-6">Обо мне</h3>
        <p className="text-gray-300 leading-relaxed">
          QA Engineer с опытом более 4 лет в тестировании веб, мобильных и десктопных приложений.
          Выстраиваю процессы тестирования с нуля, пишу автотесты и интегрирую их в пайплайн.
          Внимателен к деталям, умею находить общий язык с разработчиками и помогать команде
          достигать высокого качества продукта.
        </p>
      </section>

      <section className="bg-gray-800 py-16 px-6">
        <h3 className="text-3xl font-semibold text-center mb-8">Навыки</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {["Manual Testing", "Automation", "Test Cases", "Test Plans", "SQL", "API", "Postman", "JIRA", "Selenium", "Charles Proxy", "HTML", "CSS"].map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-gray-700 p-3 rounded-2xl text-center shadow"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-semibold mb-8 text-center">Опыт работы</h3>
        <div className="space-y-8">
          {[
            {
              company: "Белая радуга (сеть стоматологических клиник)",
              role: "QA Engineer",
              period: "10.2023 – настоящее время",
              details: "Выстраивание процесса тестирования, тестирование мобильного приложения, внедрение автотестов, тестирование API."
            },
            {
              company: "For you (Beauty APP)",
              role: "QA Engineer",
              period: "11.2022 – 09.2023",
              details: "Тестирование frontend и backend, работа с эмуляторами и реальными устройствами, тестирование API."
            },
            {
              company: "Conversion Advocates",
              role: "QA Engineer",
              period: "07.2021 – 11.2022",
              details: "A/B тестирование e-commerce сайтов, написание тест-кейсов и баг-репортов."
            }
          ].map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg"
            >
              <h4 className="text-xl font-bold">{job.company}</h4>
              <p className="text-gray-400">{job.role} • {job.period}</p>
              <p className="mt-2 text-gray-300">{job.details}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-gray-900 py-16 text-center">
        <h3 className="text-3xl font-semibold mb-6">Свяжитесь со мной</h3>
        <div className="flex justify-center gap-6">
          <a href="mailto:art.tatan@gmail.com" className="hover:text-blue-400 transition">
            <Mail size={32} />
          </a>
          <a href="https://github.com/arttatan" target="_blank" rel="noreferrer" className="hover:text-gray-400 transition">
            <Github size={32} />
          </a>
          <a href="https://linkedin.com/in/arttatan" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition">
            <Linkedin size={32} />
          </a>
        </div>
      </section>
    </div>
  );
}
