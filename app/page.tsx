"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, Users, Award, BookOpen, Star, Phone, Mail, MapPin, Calendar, ArrowRight } from "lucide-react"
import { NewsCarousel } from "@/components/news-carousel"
import Image from "next/image"
import { motion } from "framer-motion"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src="/images/fitness-technology-logo.png"
                alt="Fitness Technology Logo"
                width={60}
                height={60}
                className="h-12 w-auto"
              />
            </motion.div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">FITNESS TECHNOLOGY</h1>
              <p className="text-sm text-muted-foreground">Фитнес-школа</p>
            </div>
          </motion.div>
          <motion.nav 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:flex items-center space-x-8"
          >
            {[
              { href: "#courses", text: "Курсы" },
              { href: "#about", text: "О нас" },
              { href: "#certificates", text: "Новости" },
              { href: "#contact", text: "Контакты" }
            ].map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -2 }}
                className="text-foreground hover:text-primary transition-colors"
              >
                {link.text}
              </motion.a>
            ))}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-5">Записаться на курс</Button>
            </motion.div>
          </motion.nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative pt-12 md:pt-20 pb-20 overflow-hidden"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 dotted-pattern"
        ></motion.div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-4xl lg:text-6xl font-bold mb-6 text-foreground leading-tight tracking-tight"
              >
                Станьте <span className="text-primary">профессиональным</span> фитнес-тренером
              </motion.h1>
              <motion.p 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-lg text-muted-foreground mb-8 leading-relaxed"
              >
                Получите официальный сертификат и начните успешную карьеру в фитнес-индустрии. Наши курсы разработаны
                ведущими экспертами России.
              </motion.p>
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Выбрать курс
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent"
                  >
                    Узнать больше
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="flex items-center gap-6 mt-8"
              >
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.3 }}
                  className="flex items-center gap-2"
                >
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">500+ выпускников</span>
                </motion.div>
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                  className="flex items-center gap-2"
                >
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Официальные сертификаты</span>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div 
              initial={{ x: 100, opacity: 0, rotate: 5 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3"
              ></motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                whileHover={{ scale: 1.02 }}
                className="relative z-10"
              >
                <Image
                  src="/images/graduates-hero.jpg"
                  alt="Выпускники Fitness Technology с сертификатами"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Courses Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="courses" 
        className="py-20 bg-muted/40 relative overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4 text-foreground tracking-tight">Наши курсы</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Выберите программу обучения, которая подходит именно вам
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Персональный тренер",
                duration: "3 месяца",
                price: "45 000 ₽",
                features: [
                  "Анатомия и физиология",
                  "Составление программ",
                  "Работа с клиентами",
                  "Практические занятия",
                ],
              },
              {
                title: "Групповые программы",
                duration: "2 месяца",
                price: "35 000 ₽",
                features: [
                  "Методика групповых занятий",
                  "Музыкальное сопровождение",
                  "Мотивация группы",
                  "Безопасность",
                ],
              },
              {
                title: "Реабилитация и ЛФК",
                duration: "4 месяца",
                price: "55 000 ₽",
                features: ["Медицинские основы", "Работа с травмами", "Восстановительные программы", "Сертификация"],
              },
            ].map((course, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-foreground tracking-tight">{course.title}</CardTitle>
                    <CardDescription className="flex items-center justify-between">
                      <span>{course.duration}</span>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {course.price}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Записаться</Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="about" 
        className="py-20 bg-background relative overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h2 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl lg:text-4xl font-semibold mb-6 text-foreground tracking-tight"
              >
                Почему выбирают нас?
              </motion.h2>
              <div className="space-y-6">
                {[
                  {
                    icon: <Award className="h-6 w-6 text-primary" />,
                    title: "Официальная аккредитация",
                    description: "Наши сертификаты признаны по всей России и соответствуют международным стандартам",
                  },
                  {
                    icon: <Users className="h-6 w-6 text-primary" />,
                    title: "Опытные преподаватели",
                    description: "Команда экспертов с многолетним опытом работы в фитнес-индустрии",
                  },
                  {
                    icon: <BookOpen className="h-6 w-6 text-primary" />,
                    title: "Практический подход",
                    description: "80% времени посвящено практическим занятиям и реальным кейсам",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-2 tracking-tight">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 dotted-pattern-light opacity-50"></div>
              <div className="relative bg-primary/5 rounded-2xl p-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2 tracking-tight">500+</div>
                  <p className="text-muted-foreground mb-6">Успешных выпускников</p>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-primary fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    "Отличная школа с профессиональным подходом. Рекомендую всем, кто хочет работать в фитнесе!"
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* News Section */}
      <section className="py-20 bg-muted/20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4 text-foreground tracking-tight">
              Последние новости
            </h2>
            <p className="text-lg text-muted-foreground">Следите за обновлениями и новостями из нашей школы и фитнес-индустрии</p>
          </div>

          <NewsCarousel>
                          {[
                {
                  image: "/images/news1.jpg",
                  title: "Практические занятия в современном зале",
                  excerpt:
                    "Наши студенты получают практический опыт в оборудованных по последнему слову техники залах с профессиональным оборудованием.",
                  date: "15 января 2024",
                },
                {
                  image: "/images/news2.jpg",
                  title: "Групповые тренировки и командная работа",
                  excerpt: "Изучаем методики проведения групповых занятий и создания мотивирующей атмосферы для достижения результатов.",
                  date: "12 января 2024",
                },
                {
                  image: "/images/news3.jpg",
                  title: "Теоретические занятия с экспертами",
                  excerpt: "Углубленное изучение анатомии, физиологии и современных методик тренировок под руководством опытных преподавателей.",
                  date: "8 января 2024",
                },
                {
                  image: "/images/news4.jpg",
                  title: "Сертификация и вручение дипломов",
                  excerpt:
                    "Торжественное вручение сертификатов выпускникам, успешно завершившим курс и готовым к работе в фитнес-индустрии.",
                  date: "5 января 2024",
                },
            ].map((news, index) => (
              <Card key={index} className="flex-shrink-0 w-80 hover:shadow-lg transition-all duration-300 overflow-hidden pt-0">
                <div className="relative h-48 overflow-hidden">
                  <Image src={news.image || "/placeholder.svg"} alt={news.title} fill className="object-cover" />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>{news.date}</span>
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground tracking-tight line-clamp-2">
                    {news.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{news.excerpt}</p>
                  <Button variant="outline" size="sm" className="w-full group bg-transparent">
                    Узнать больше
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </NewsCarousel>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4 text-foreground tracking-tight">Свяжитесь с нами</h2>
            <p className="text-lg text-muted-foreground">Готовы начать свой путь в фитнес-индустрии?</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground tracking-tight">
                    Отправить сообщение
                  </CardTitle>
                  <CardDescription>Заполните форму и мы свяжемся с вами в ближайшее время</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="text-sm font-semibold text-foreground mb-3 block">
                        Имя *
                      </label>
                      <Input 
                        id="firstName" 
                        placeholder="Ваше имя" 
                        className="h-11 border-2 border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="text-sm font-semibold text-foreground mb-3 block">
                        Фамилия *
                      </label>
                      <Input 
                        id="lastName" 
                        placeholder="Ваша фамилия" 
                        className="h-11 border-2 border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-foreground mb-3 block">
                      Email *
                    </label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="your@email.com" 
                      className="h-11 border-2 border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-sm font-semibold text-foreground mb-3 block">
                      Телефон *
                    </label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+7 (___) ___-__-__" 
                      className="h-11 border-2 border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="course" className="text-sm font-semibold text-foreground mb-3 block">
                      Интересующий курс *
                    </label>
                    <Select>
                      <SelectTrigger className="h-11 border-2 border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200">
                        <SelectValue placeholder="Выберите курс" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Персональный тренер</SelectItem>
                        <SelectItem value="group">Групповые программы</SelectItem>
                        <SelectItem value="rehab">Реабилитация и ЛФК</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-semibold text-foreground mb-3 block">
                      Сообщение
                    </label>
                    <Textarea 
                      id="message" 
                      placeholder="Расскажите о ваших целях и вопросах..." 
                      rows={4}
                      className="border-2 border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
                    />
                  </div>
                  <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold">
                    Отправить сообщение
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {[
                {
                  icon: <Phone className="h-6 w-6 text-primary" />,
                  title: "Телефон",
                  content: "+7 (495) 123-45-67",
                  description: "Звоните с 9:00 до 18:00",
                },
                {
                  icon: <Mail className="h-6 w-6 text-primary" />,
                  title: "Email",
                  content: "info@fitness-tech.ru",
                  description: "Ответим в течение 24 часов",
                },
                {
                  icon: <MapPin className="h-6 w-6 text-primary" />,
                  title: "Адрес",
                  content: "Москва, ул. Спортивная, 15",
                  description: "Метро Спортивная, 5 минут пешком",
                },
              ].map((contact, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        {contact.icon}
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground mb-1 tracking-tight">{contact.title}</h3>
                        <p className="text-foreground font-medium">{contact.content}</p>
                        <p className="text-sm text-muted-foreground">{contact.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/fitness-technology-logo.png"
                  alt="Fitness Technology Logo"
                  width={40}
                  height={40}
                  className="h-8 w-auto brightness-0 invert"
                />
                <div>
                  <h3 className="font-medium tracking-tight">FITNESS TECHNOLOGY</h3>
                </div>
              </div>
              <p className="text-sm text-background/70">Профессиональная подготовка фитнес-тренеров с 2015 года</p>
            </div>
            <div>
              <h4 className="font-medium mb-4 tracking-tight">Курсы</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>Персональный тренер</li>
                <li>Групповые программы</li>
                <li>Реабилитация и ЛФК</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 tracking-tight">Компания</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>О нас</li>
                <li>Преподаватели</li>
                <li>Отзывы</li>
                <li>Вакансии</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 tracking-tight">Контакты</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>+7 (495) 123-45-67</li>
                <li>info@fitness-tech.ru</li>
                <li>Москва, ул. Спортивная, 15</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/70">
            <p>&copy; 2025 Fitness Technology. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
