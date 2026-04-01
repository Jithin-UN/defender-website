export const carData = {
  hero: {
    title: "Defender",
    price: "€1.5M",
    cta: "Inquire Now",
  },
  design: {
    title: "Design",
    text: "Aluminum Unibody Monocoque",
  },
  engine: {
    title: "Engine",
    specs: ["V8", "525HP"],
  },
  specifications: [
    {
      category: "Engine",
      items: [
        { label: "Configuration", value: "Supercharged V8" },
        { label: "Displacement", value: "5.0L" },
        { label: "Power", value: "525HP" },
        { label: "Torque", value: "625Nm" },
        { label: "Redline", value: "6,500RPM" },
        { label: "Aspiration", value: "Supercharged" },
      ]
    },
    {
      category: "Performance",
      items: [
        { label: "0-100 km/h", value: "5.2sec" },
        { label: "Top Speed", value: "240km/h" },
        { label: "Lateral G", value: "0.85G" },
        { label: "Braking (60-0)", value: "36m" },
        { label: "Power-to-Weight", value: "212HP/ton" },
      ]
    },
    {
      category: "Chassis",
      items: [
        { label: "Monocoque", value: "Aluminum Unibody" },
        { label: "Weight", value: "2,471kg" },
        { label: "Transmission", value: "8-Speed Auto" },
        { label: "Wheels", value: "22\" Forged Alloy" },
        { label: "Brakes", value: "Ventilated Disc" },
      ]
    },
    {
      category: "Dimensions",
      items: [
        { label: "Length", value: "4,323mm" },
        { label: "Width", value: "2,008mm" },
        { label: "Height", value: "1,969mm" },
        { label: "Wheelbase", value: "2,587mm" },
      ]
    }
  ],
  features: [
    {
      icon: "🏔️",
      title: "Terrain Response 2",
      description: "Dynamic driving modes adapt to mud, sand, rock crawl, and snow, optimizing engine and gearbox for maximum traction."
    },
    {
      icon: "🛡️",
      title: "D7x Architecture",
      description: "Ultra-stiff aluminum monocoque capable of withstanding extreme off-road punishment while maintaining luxury refinement."
    },
    {
      icon: "🌊",
      title: "Wade Sensing",
      description: "Ultrasonic sensors in the door mirrors detect water depth up to 900mm to aid during extreme water crossings."
    },
    {
      icon: "⚙️",
      title: "Active Differential",
      description: "Torque vectoring by braking and an electronic active rear differential ensure maximum power delivery on challenging surfaces."
    }
  ]
};
