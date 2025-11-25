'use client';

import React, { useState } from 'react';
import { Heart, Activity, Users, Share2, Calendar, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../src/components/ui/card';
import { Progress } from '../src/components/ui/progress';
import { Badge } from '../src/components/ui/badge';
import { Button } from '../src/components/ui/button';
import { Separator } from '../src/components/ui/separator';
import { mockData } from '../src/mockData';

export default function CrowdfundPage() {
  const [copiedUPI, setCopiedUPI] = useState(false);

  const { 
    babyInfo, 
    fundraising, 
    upiDetails, 
    donors, 
    updates,
    aboutCHD 
  } = mockData;

  const progressPercentage = (fundraising.currentAmount / fundraising.goalAmount) * 100;

  const copyUPIId = () => {
    navigator.clipboard.writeText(upiDetails.upiId);
    setCopiedUPI(true);
    setTimeout(() => setCopiedUPI(false), 2000);
  };

  const shareContent = () => {
    if (navigator.share) {
      navigator.share({
        title: babyInfo.title,
        text: babyInfo.description,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-rose-100">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="text-rose-500 fill-rose-500" size={28} />
            <h1 className="text-xl font-bold text-gray-800">Hope for Our Little Warrior</h1>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={shareContent}
            className="flex items-center gap-2 hover:bg-rose-50 transition-all duration-300"
          >
            <Share2 size={16} />
            Share
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100/30 to-blue-100/30 -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-rose-500 hover:bg-rose-600 text-white px-4 py-1 text-sm transition-all duration-300">
              Urgent Medical Support Needed
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {babyInfo.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              {babyInfo.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-rose-500" />
                <span>Expected: {babyInfo.expectedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity size={18} className="text-rose-500" />
                <span>Condition: {babyInfo.condition}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fundraising Progress Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-rose-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl md:text-3xl flex items-center justify-center gap-2">
                  <TrendingUp className="text-rose-500" size={28} />
                  Fundraising Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-3 text-sm md:text-base">
                      <span className="font-semibold text-gray-700">Raised</span>
                      <span className="font-semibold text-gray-700">Goal</span>
                    </div>
                    <Progress value={progressPercentage} className="h-4 mb-3" />
                    <div className="flex justify-between items-baseline">
                      <div>
                        <p className="text-3xl md:text-4xl font-bold text-rose-600">
                          ₹{fundraising.currentAmount.toLocaleString('en-IN')}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {progressPercentage.toFixed(1)}% of goal reached
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl md:text-3xl font-bold text-gray-700">
                          ₹{fundraising.goalAmount.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-around text-center">
                    <div>
                      <p className="text-2xl md:text-3xl font-bold text-rose-600">{fundraising.donorsCount}</p>
                      <p className="text-sm text-gray-600 mt-1">Donors</p>
                    </div>
                    <div className="h-16 w-px bg-gray-200"></div>
                    <div>
                      <p className="text-2xl md:text-3xl font-bold text-blue-600">{fundraising.daysLeft}</p>
                      <p className="text-sm text-gray-600 mt-1">Days Left</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* UPI Donation Section */}
      <section className="py-16 bg-gradient-to-b from-white to-rose-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Support Our Little Fighter</h3>
            <p className="text-gray-600 mb-8">Every contribution brings us closer to giving our baby a fighting chance</p>
            
            <Card className="border-2 border-rose-200 shadow-xl">
              <CardContent className="p-8">
                <div className="bg-white p-6 rounded-xl shadow-inner mb-6 inline-block">
                  <img 
                    src={upiDetails.qrCodeUrl} 
                    alt="UPI QR Code" 
                    className="w-64 h-64 mx-auto"
                  />
                </div>
                <p className="text-sm text-gray-600 mb-4">Scan QR code with any UPI app to donate</p>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">UPI ID</p>
                  <div className="flex items-center justify-center gap-2">
                    <code className="text-lg font-mono font-semibold text-gray-800">{upiDetails.upiId}</code>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={copyUPIId}
                      className="hover:bg-rose-50 transition-all duration-300"
                    >
                      {copiedUPI ? '✓ Copied' : 'Copy'}
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-4">Or use the UPI ID above for direct payment</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About CHD TOF Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Activity className="text-rose-500 mx-auto mb-4" size={40} />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Understanding {babyInfo.condition}</h3>
            </div>
            <Card className="border-rose-100">
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">{aboutCHD.description}</p>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">Medical Needs:</h4>
                  <ul className="space-y-2 text-gray-700">
                    {aboutCHD.medicalNeeds.map((need, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Heart className="text-rose-500 mt-1 flex-shrink-0" size={18} />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donors Wall */}
      <section className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Users className="text-blue-600 mx-auto mb-4" size={40} />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Our Angels of Hope</h3>
              <p className="text-gray-600">Thank you to all our generous supporters</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {donors.map((donor, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 border-blue-100 hover:border-blue-300">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">{donor.name}</p>
                        <p className="text-sm text-gray-500">{donor.date}</p>
                      </div>
                      <Badge className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                        ₹{donor.amount.toLocaleString('en-IN')}
                      </Badge>
                    </div>
                    {donor.message && (
                      <p className="text-sm text-gray-600 italic mt-3 border-l-2 border-blue-300 pl-3">
                        "{donor.message}"
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Updates Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Medical Updates</h3>
            <div className="space-y-6">
              {updates.map((update, index) => (
                <Card key={index} className="border-l-4 border-rose-400 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{update.title}</CardTitle>
                      <Badge variant="outline" className="text-xs">{update.date}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{update.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="text-rose-500 fill-rose-500 mx-auto mb-4" size={36} />
            <h4 className="text-2xl font-bold mb-4">Thank You For Your Support</h4>
            <p className="text-gray-400 mb-6">Every donation, prayer, and share makes a difference in our baby's life</p>
            <Separator className="my-6 bg-gray-700" />
            <div className="text-sm text-gray-400">
              <p>For any queries, please contact:</p>
              <p className="mt-2 font-semibold text-white">Email: support@babyhopefund.com | Phone: +91 98765 43210</p>
            </div>
            <p className="text-xs text-gray-500 mt-8">© 2025 Baby Hope Fund. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}