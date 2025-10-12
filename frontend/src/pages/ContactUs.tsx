import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  Phone,
  MessageSquare,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { useAddMessageMutation } from "@/api/apiSlice";
import { useState } from "react";

export default function ContactUs() {
  //handle contact form message
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [addMessage, { isLoading }] = useAddMessageMutation();

  const handleMessage = async () => {
    if (!name || !email || !subject || !message) {
      setFormError("Please fill all fields! All fields are required!");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setFormError("Please enter a valid email address!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("subject", subject);
      formData.append("message", message);
      formData.append("formError", formError);

      await addMessage(formData).unwrap();
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setFormError("");
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <div className="w-full max-w-7xl mx-auto px-4 py-12 space-y-20">
        {/* Hero Section */}
        <section className="relative text-center h-80 rounded-3xl overflow-hidden">
          <img
            src="/images/contactBanner.png"
            alt="Contact background"
            className="absolute inset-0 w-full h-full object-cover brightness-75"
          />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white space-y-4">
            <h1 className="text-5xl font-extrabold">
              Get in Touch with FoodFusion
            </h1>
            <p className="text-lg max-w-3xl">
              Have an enquiry, suggestion, or collaboration idea? We’d love to
              hear from you! Our team is here to help with any questions about
              recipes, accounts, or community partnerships.
            </p>
            <a href="#contact-form">
              <Button
                size="lg"
                className="cursor-pointer bg-food text-white hover:bg-food/90"
              >
                Send Message
              </Button>
            </a>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact-form" className="space-y-8 text-center">
          <h2 className="text-4xl font-bold">Contact Form</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Fill out the form below, and we’ll get back to you within 1–3
            business days.
          </p>
          {formError && <p className="text-destructive">{formError}</p>}
          <Card className="max-w-3xl mx-auto p-8 shadow-lg">
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  type="email"
                  value={email}
                  placeholder="Your Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              <Textarea
                placeholder="Your Message"
                value={message}
                rows={5}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button
                className="w-full bg-food text-white hover:bg-food/90"
                onClick={handleMessage}
              >
                {isLoading ? "Sending..." : "Send Message"}
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Contact Info Section */}
        <section className="space-y-8">
          <h2 className="text-4xl font-bold text-center">
            Contact Information
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <Card className="p-6 flex flex-col items-center text-center space-y-3 bg-food text-white">
              <Mail className="w-10 h-10" />
              <h3 className="text-xl font-semibold">Email</h3>
              <p>support@foodfusion.com</p>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center space-y-3 bg-food text-white">
              <Phone className="w-10 h-10" />
              <h3 className="text-xl font-semibold">Phone</h3>
              <p>+1 (800) 555-0123</p>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center space-y-3 bg-food text-white">
              <MessageSquare className="w-10 h-10" />
              <h3 className="text-xl font-semibold">Socials</h3>
              <div className="flex gap-4 justify-center mt-2">
                <Facebook className="w-6 h-6 hover:text-gray-200 cursor-pointer" />
                <Instagram className="w-6 h-6 hover:text-gray-200 cursor-pointer" />
                <Twitter className="w-6 h-6 hover:text-gray-200 cursor-pointer" />
              </div>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-8">
          <h2 className="text-4xl font-bold text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-700 text-center max-w-3xl mx-auto">
            Here are some quick answers to questions we often receive. Don’t see
            what you’re looking for? Send us a message and we’ll be happy to
            help.
          </p>

          <Accordion type="single" collapsible className="max-w-3xl mx-auto">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                How long does it take to get a response?
              </AccordionTrigger>
              <AccordionContent>
                We usually reply within 1–3 business days. During busy times, it
                may take slightly longer.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                Can I collaborate or partner with FoodFusion?
              </AccordionTrigger>
              <AccordionContent>
                Absolutely! We love working with culinary creators and brands.
                Use the contact form above and select “Collaboration” in your
                subject.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>How can I submit my recipe?</AccordionTrigger>
              <AccordionContent>
                You can easily share your recipe by visiting the{" "}
                {
                  <Link
                    to={"/recipes"}
                    className="text-food font-semibold hover:underline cursor-pointer transition-colors duration-200"
                  >
                    “Recipes”
                  </Link>
                }{" "}
                page and clicking “Share Your Recipe.”
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>Is FoodFusion free to use?</AccordionTrigger>
              <AccordionContent>
                Yes! FoodFusion is completely free for all users. You can
                explore, share, and connect with no hidden costs.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-food">
              Message Sent!
            </DialogTitle>
            <DialogDescription className="text-gray-600 mt-2">
              Thank you for reaching out to{" "}
              <span className="font-semibold text-food">FoodFusion</span>! Our
              team will get back to you within 1–3 business days.
            </DialogDescription>
          </DialogHeader>
          <Button
            onClick={() => setShowSuccess(false)}
            className="mt-6 bg-food text-white hover:bg-food/90"
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
