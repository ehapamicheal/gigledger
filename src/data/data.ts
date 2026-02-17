// NAVBAR LINKS
export const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "pricing", label: "Pricing" },
    { id: "support", label: "Support" }
];



// STREAMLINE DATA
import { RiHourglassLine, RiCalendar2Line } from "react-icons/ri";
import { AccordionItem } from "@/types/accordionItems";

export const streamlineData: AccordionItem[] = [
    {
        id: 1,
        title: "Create and manage contracts with ease",
        description: "With Gigledger, you can create as many contracts as you like for as many clients. Fill in the details once for each business you work for. Specify whether you work daily or hourly. Mention your billing details, payment terms, and your contract is ready to track.",
        icon: RiHourglassLine,
    },
    {
        id: 2,
        title: "Submit timesheets and secure approvals on the go",
        description: "Gigledger lets you manage your timesheets from anywhere, anytime. Check and submit a timesheet for billable quantities. Track timesheets to see who's approved. Send automated reminders for late approvals. Get notified for approved timesheets.",
        icon: RiCalendar2Line,
    },
    {
        id: 3,
        title: "Generate professional invoices automatically and get paid faster",
        description: "As soon as the timesheet gets approved, Gigledger sends the invoice to the client. The invoice carries your business logo and contact details. It also includes your banking details for clients to send payments.",
        icon: RiHourglassLine,
    },
];

// FAQ DATA
export const faqData: AccordionItem[] = [
    {
        id: 1,
        title: "What factors determine the pricing of SEO services?",
        description: "Gigledger HR provides cost-effective HR solutions for startups and SMBs, helping them establish efficient HR operations, manage growing teams.",
    },
    {
        id: 2,
        title: "Is there a standard pricing model for SEO services?",
        description: "Gigledger HR provides cost-effective HR solutions for startups and SMBs, helping them establish efficient HR operations, manage growing teams.",
    },
    {
        id: 3,
        title: "What is included in the typical SEO agency pricing package?",
        description: "Gigledger HR provides cost-effective HR solutions for startups and SMBs, helping them establish efficient HR operations, manage growing teams.",
    },
    {
        id: 4,
        title: "Do SEO agencies guarantee specific rankings?",
        description: "Gigledger HR provides cost-effective HR solutions for startups and SMBs, helping them establish efficient HR operations, manage growing teams.",
    },
    {
        id: 5,
        title: "Solutions for startups and SMBs, helping establish?",
        description: "Gigledger HR provides cost-effective HR solutions for startups and SMBs, helping them establish efficient HR operations, manage growing teams.",
    },
];


// CLIENTS WORID WIDE
import { ClientLogo } from "@/types/clientLogo";

export const clientsWorldWide: ClientLogo[] = [
    { icon: "/svgs/lotus.svg" },
    { icon: "/svgs/discover.svg" },
    { icon: "/svgs/baloon.svg" },
    { icon: "/svgs/nanosoft.svg" },
    { icon: "/svgs/tray.svg" },
    { icon: "/svgs/dunya.svg" },
    { icon: "/svgs/path-thunder.svg" },
    { icon: "svgs/bright.svg" },
    { icon: "/svgs/money-grow.svg" },
];



import { PersonaData } from "@/types/personaItem";
export const personasData: PersonaData[] = [
    {
        id: "employee",
        name: "Employee",
        image: "/images/time-sheet-1.png",
    },
    {
        id: "vendor",
        name: "Vendor",
        image: "/images/time-sheet-2.png",
    },
    {
        id: "freelancer",
        name: "Freelancer",
        image: "/images/time-sheet-3.png",
    },
    {
        id: "consultant",
        name: "Consultant",
        image: "/images/time-sheet-4.png",
    },
];


// PRICING DATA
import { PricingPlan } from "@/types/pricing";

export const pricingData: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter",
        monthlyPrice: 39,
        yearlyPrice: 29,
        buttonText: "Signup Now",
        features: [
            "Standard Performance",
            "2 website",
            "Unmetered bandwidth",
            "100 GB storage",
            "1 database",
            "Premium Support",
            "Standard Performance",
            "2 website",
            "Unmetered bandwidth",
            "100 GB storage",
            "1 database",
            "Premium Support",
            "Standard Performance",
        ]
    },
    {
        id: "business",
        name: "Business",
        monthlyPrice: 99,
        yearlyPrice: 69,
        buttonText: "Signup Now",
        isPopular: true,
        features: [
            "Standard Performance",
            "2 website",
            "Unmetered bandwidth",
            "100 GB storage",
            "1 database",
            "Premium Support",
            "Standard Performance",
            "2 website",
            "Unmetered bandwidth",
            "100 GB storage",
            "1 database",
            "Premium Support",
        ]
    }
];

// TESTIMONIALS DATA
import { Testimonial } from "@/types/testimonial";

export const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: "Adam Smith",
        role: "Business Owner",
        location: "Kenya",
        image: "/images/img-10.png",
        content: "The automation features save me hours every week — absolutely love the simplicity."
    },
    {
        id: 2,
        name: "Linda Anderson",
        role: "Client",
        location: "Nigeria",
        image: "/images/img-7.png",
        content: "This is one of the best investments our company made. Great value and reliable results."
    },
    {
        id: 3,
        name: "Jerome Bell",
        role: "Marketing Director",
        location: "Ghana",
        image: "/images/img-8.png",
        content: "We've seen a significant increase in productivity since using this system for our team."
    },
    {
        id: 4,
        name: "Robert Fox",
        role: "Freelancer",
        location: "South Africa",
        image: "/images/img-9.png",
        content: "The best tool for managing multiple clients and invoices in one place."
    },
    {
        id: 5,
        name: "Kristin Watson",
        role: "Project Manager",
        location: "Rwanda",
        image: "/images/img-10.png",
        content: "Simple, intuitive, and powerful. It has completely changed how we handle timesheets."
    },
    {
        id: 6,
        name: "Arlene McCoy",
        role: "Startup Founder",
        location: "Uganda",
        image: "/images/img-11.png",
        content: "Highly recommended for any growing business looking to professionalize their operations."
    },
    {
        id: 7,
        name: "Arlene McCoy",
        role: "Startup Founder",
        location: "Uganda",
        image: "/images/img-8.png",
        content: "Highly recommended for any growing business looking to professionalize their operations."
    }
];

// AUTOMATION DATA
import { AutomationItem } from "@/types/automationItem";
export const automationData: AutomationItem[] = [
    {
        id: 1,
        category: "TIMESHEET",
        title: "Automated Timesheet & Approval",
        description: "Contractor acknowledges timesheet - Our systems requests for timesheet approval and sends multiple reminders to your clients",
    },
    {
        id: 2,
        category: "INVOICING",
        title: "Generate Invoice",
        description: "Invoices are generated on a schedule that you have configured and sent to your clients in time for payment.",
    },
    {
        id: 3,
        category: "REPORTS",
        title: "Quarterly Reports & Pay Receipts",
        description: "Gigledger will send your accountants, the invoices for each quarter for VAT and other accounting purposes.",
    },
];

export const timeSheetWords = [
    "All-in-one",
    "Timesheet",
    "and",
    "Invoicing",
    "System",
    "for",
    "small",
    "team"
];