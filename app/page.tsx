import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Home, Scissors, Cat, Stethoscope, Truck, ArrowRight, Star, Users, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "Building a Future for Natchitoches Parish Animals",
  description:
    "FAUNA is an all-volunteer 501(c)(3) animal rescue in Natchitoches, LA offering foster care, spay/neuter, TNR, community health fairs, and emergency transport.",
}

const programs = [
  {
    icon: Star,
    title: "PACT Therapy",
    description: "Pet-Assisted Crisis & Trauma therapy using the healing power of the human-animal bond.",
    color: "bg-purple-100 text-purple-700",
    href: "/programs#pact",
  },
  {
    icon: Scissors,
    title: "Spay Natchitoches",
    description: "Affordable spay and neuter services to reduce overpopulation and improve pet health.",
    color: "bg-[#0099FF]/10 text-[#0099FF]",
    href: "/programs#spay",
  },
  {
    icon: Cat,
    title: "TNR Program",
    description: "Trap-Neuter-Return humanely manages community cat populations across the parish.",
    color: "bg-[#33CCCC]/10 text-[#33CCCC]",
    href: "/programs#tnr",
  },
  {
    icon: Stethoscope,
    title: "Community Health Fairs",
    description: "Mobile wellness clinics with bath & nail days, vaccines, and microchipping events.",
    color: "bg-[#33CCCC]/10 text-[#33CCCC]",
    href: "/programs#health",
  },
  {
    icon: Truck,



