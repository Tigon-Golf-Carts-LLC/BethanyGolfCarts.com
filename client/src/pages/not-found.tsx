import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SEOHead 
        title="404 Page Not Found"
        description="The page you're looking for cannot be found. Browse our golf cart inventory or contact us for assistance. Call 1-844-844-6638."
        canonicalUrl="https://bethanygolfcarts.com/404"
        ogImage="/attached_assets/a-photograph-of-a-modern-golf-cart-deale_1Cnk505HSlGhjw-TPLFg9w_nDZV9Dn5QHiGR5OY8JPBgA_1753453234033.png"
        ogType="website"
        ogImageWidth="1200"
        ogImageHeight="630"
      />
      
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <div className="flex justify-center mb-4">
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">404 Page Not Found</h1>
            <p className="text-gray-600 mb-6">
              The page you're looking for cannot be found. Let's get you back on track.
            </p>
            <div className="space-y-3">
              <Link href="/">
                <Button className="w-full bg-theme-primary text-white">
                  Return Home
                </Button>
              </Link>
              <Link href="/inventory">
                <Button variant="outline" className="w-full">
                  Browse Inventory
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="w-full">
                  Contact Us
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}