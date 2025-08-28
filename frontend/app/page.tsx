"use client"

import Link from "next/link"

import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, QrCode, Shield, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <motion.header
        className="border-b border-border bg-card"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href={'/'}>
              <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.02 }}>
                <motion.div
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <QrCode className="h-4 w-4" />
                </motion.div>
                <h1 className="text-xl font-bold text-foreground">CareVault</h1>
              </motion.div>
            </Link>
            <div className="flex gap-2">
              <Link href="/patient-onboarding">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" className="transition-all duration-200 hover:bg-accent bg-transparent">
                    Patient Portal
                  </Button>
                </motion.div>
              </Link>
              <Link href="/doctor-login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="transition-all duration-200">Doctor Portal</Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          className="text-center space-y-6 max-w-3xl mx-auto"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.h1
            className="text-4xl font-bold text-foreground"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Decentralized Health Records
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Secure, private, and patient-controlled medical records on the blockchain
          </motion.p>
          <motion.div
            className="flex justify-center gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link href="/patient-onboarding">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="gap-2 transition-all duration-200">
                  <Users className="h-5 w-5" />
                  Patient Access
                </Button>
              </motion.div>
            </Link>
            <Link href="/doctor-login">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-transparent transition-all duration-200 hover:bg-accent"
                >
                  <FileText className="h-5 w-5" />
                  Healthcare Provider
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.1 }}
        >
          {[
            {
              icon: Shield,
              title: "Secure & Private",
              desc: "Your medical records are encrypted and stored on IPFS with blockchain verification",
              color: "text-primary",
            },
            {
              icon: Users,
              title: "Patient Controlled",
              desc: "You own and control access to your medical data with granular permissions",
              color: "text-primary",
            },
            {
              icon: QrCode,
              title: "Easy Access",
              desc: "Share your medical history instantly with healthcare providers using QR codes",
              color: "text-primary",
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <Card className="transition-all duration-300 hover:shadow-lg border-2 hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <feature.icon className={`h-5 w-5 ${feature.color}`} />
                    </motion.div>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  )
}
