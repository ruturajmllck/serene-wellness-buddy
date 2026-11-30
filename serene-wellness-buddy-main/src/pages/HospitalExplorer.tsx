import { Building2, Users, Heart, Stethoscope, Bed, Coffee } from "lucide-react";

const HospitalExplorer = () => {
  const departments = [
    {
      id: "emergency",
      name: "Emergency Room",
      description: "24/7 urgent care and trauma center",
      icon: Heart,
      color: "wellness-mint",
      staff: "Dr. Smith, Nurse Johnson",
      hours: "24/7"
    },
    {
      id: "cardiology", 
      name: "Cardiology",
      description: "Heart health specialists and care",
      icon: Stethoscope,
      color: "wellness-peach",
      staff: "Dr. Wilson, Dr. Brown",
      hours: "8:00 AM - 6:00 PM"
    },
    {
      id: "general",
      name: "General Ward",
      description: "Recovery and patient care rooms",
      icon: Bed,
      color: "wellness-blue",
      staff: "Nurse Taylor, Nurse Davis",
      hours: "Visiting: 10:00 AM - 8:00 PM"
    },
    {
      id: "cafeteria",
      name: "Cafeteria",
      description: "Dining area for patients and visitors",
      icon: Coffee,
      color: "wellness-lavender",
      staff: "Chef Martinez, Staff",
      hours: "6:00 AM - 9:00 PM"
    }
  ];

  const facilities = [
    "Free WiFi throughout the hospital",
    "Patient library and quiet areas",
    "Chapel for prayer and meditation",
    "Gift shop and pharmacy",
    "Parking available for visitors",
    "Wheelchair accessible entrances"
  ];

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="wellness-card text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-float mb-4">
          <Building2 className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Hospital Explorer</h1>
        <p className="text-muted-foreground">
          Learn about our departments and facilities
        </p>
      </div>

      {/* Virtual Tour */}
      <div className="wellness-card">
        <h2 className="text-lg font-semibold text-foreground mb-4">Department Tour</h2>
        <div className="grid grid-cols-2 gap-3">
          {departments.map((dept) => {
            const IconComponent = dept.icon;
            
            return (
              <div
                key={dept.id}
                className="wellness-card hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 ${dept.color} rounded-xl mb-3`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="font-semibold text-sm text-foreground mb-1">
                  {dept.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">
                  {dept.description}
                </p>
                
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-primary" />
                    <span className="text-muted-foreground">{dept.staff}</span>
                  </div>
                  <div className="text-muted-foreground">
                    {dept.hours}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hospital Map */}
      <div className="wellness-card">
        <h2 className="text-lg font-semibold text-foreground mb-4">Hospital Layout</h2>
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 border border-primary/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="w-12 h-8 bg-wellness-mint rounded mx-auto"></div>
              <span className="text-xs text-muted-foreground">Emergency</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-8 bg-wellness-peach rounded mx-auto"></div>
              <span className="text-xs text-muted-foreground">Cardiology</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-8 bg-wellness-blue rounded mx-auto"></div>
              <span className="text-xs text-muted-foreground">Reception</span>
            </div>
            <div className="col-span-2 space-y-2">
              <div className="w-full h-12 bg-wellness-lavender rounded"></div>
              <span className="text-xs text-muted-foreground">General Ward</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-8 bg-wellness-sage rounded mx-auto"></div>
              <span className="text-xs text-muted-foreground">Cafeteria</span>
            </div>
          </div>
        </div>
      </div>

      {/* Facilities & Services */}
      <div className="wellness-card">
        <h2 className="text-lg font-semibold text-foreground mb-4">Facilities & Services</h2>
        <div className="space-y-3">
          {facilities.map((facility, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
              <span className="text-sm text-foreground">{facility}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="wellness-card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <h3 className="font-semibold text-foreground mb-3">Need Help?</h3>
        <div className="space-y-2 text-sm">
          <p className="text-foreground">
            <span className="font-medium">Main Reception:</span> Extension 100
          </p>
          <p className="text-foreground">
            <span className="font-medium">Nurse Station:</span> Press call button
          </p>
          <p className="text-foreground">
            <span className="font-medium">Emergency:</span> Red emergency button
          </p>
        </div>
      </div>
    </div>
  );
};

export default HospitalExplorer;