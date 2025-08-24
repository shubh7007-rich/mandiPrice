export interface MandiRecord {
  state: string
  district: string
  market: string
  commodity: string
  variety: string
  arrival_date: string
  min_price: string
  max_price: string
  modal_price: string
}

export const mockMandiData: MandiRecord[] = [
  // Maharashtra
  {
    state: "Maharashtra",
    district: "Pune",
    market: "Pune APMC",
    commodity: "Apple",
    variety: "Red Delicious",
    arrival_date: "2024-12-15",
    min_price: "8000",
    max_price: "12000",
    modal_price: "10000"
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    market: "Mumbai APMC",
    commodity: "Apple",
    variety: "Green Apple",
    arrival_date: "2024-01-15",
    min_price: "7500",
    max_price: "11000",
    modal_price: "9500"
  },
  {
    state: "Maharashtra",
    district: "Nashik",
    market: "Nashik APMC",
    commodity: "Apple",
    variety: "Red Delicious",
    arrival_date: "2024-01-15",
    min_price: "8200",
    max_price: "12500",
    modal_price: "10500"
  },
  {
    state: "Karnataka",
    district: "Bangalore",
    market: "Bangalore APMC",
    commodity: "Apple",
    variety: "Green Apple",
    arrival_date: "2024-01-15",
    min_price: "7800",
    max_price: "11500",
    modal_price: "9800"
  },
  {
    state: "Tamil Nadu",
    district: "Chennai",
    market: "Chennai APMC",
    commodity: "Apple",
    variety: "Red Delicious",
    arrival_date: "2024-01-15",
    min_price: "8500",
    max_price: "13000",
    modal_price: "11000"
  },
  {
    state: "Maharashtra",
    district: "Pune",
    market: "Pune APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-01-15",
    min_price: "2200",
    max_price: "2800",
    modal_price: "2500"
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    market: "Mumbai APMC",
    commodity: "Wheat",
    variety: "Lokwan",
    arrival_date: "2024-01-15",
    min_price: "2100",
    max_price: "2700",
    modal_price: "2400"
  },
  {
    state: "Uttar Pradesh",
    district: "Lucknow",
    market: "Lucknow APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-01-15",
    min_price: "2300",
    max_price: "2900",
    modal_price: "2600"
  },
  {
    state: "Punjab",
    district: "Ludhiana",
    market: "Ludhiana APMC",
    commodity: "Wheat",
    variety: "Lokwan",
    arrival_date: "2024-01-15",
    min_price: "2400",
    max_price: "3000",
    modal_price: "2700"
  },
  {
    state: "Maharashtra",
    district: "Pune",
    market: "Pune APMC",
    commodity: "Rice",
    variety: "Basmati",
    arrival_date: "2024-01-15",
    min_price: "3500",
    max_price: "4500",
    modal_price: "4000"
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    market: "Mumbai APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-01-15",
    min_price: "3200",
    max_price: "4200",
    modal_price: "3700"
  },
  {
    state: "Tamil Nadu",
    district: "Chennai",
    market: "Chennai APMC",
    commodity: "Rice",
    variety: "Basmati",
    arrival_date: "2024-01-15",
    min_price: "3600",
    max_price: "4600",
    modal_price: "4100"
  },
  {
    state: "Maharashtra",
    district: "Pune",
    market: "Pune APMC",
    commodity: "Onion",
    variety: "Red Onion",
    arrival_date: "2024-01-15",
    min_price: "1500",
    max_price: "2500",
    modal_price: "2000"
  },
  {
    state: "Maharashtra",
    district: "Nashik",
    market: "Nashik APMC",
    commodity: "Onion",
    variety: "Red Onion",
    arrival_date: "2024-01-15",
    min_price: "1400",
    max_price: "2400",
    modal_price: "1900"
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    market: "Mumbai APMC",
    commodity: "Onion",
    variety: "White Onion",
    arrival_date: "2024-01-15",
    min_price: "1600",
    max_price: "2600",
    modal_price: "2100"
  },
  {
    state: "Maharashtra",
    district: "Pune",
    market: "Pune APMC",
    commodity: "Potato",
    variety: "Fresh",
    arrival_date: "2024-01-15",
    min_price: "800",
    max_price: "1200",
    modal_price: "1000"
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    market: "Mumbai APMC",
    commodity: "Potato",
    variety: "Fresh",
    arrival_date: "2024-01-15",
    min_price: "750",
    max_price: "1150",
    modal_price: "950"
  },
  {
    state: "Uttar Pradesh",
    district: "Lucknow",
    market: "Lucknow APMC",
    commodity: "Potato",
    variety: "Fresh",
    arrival_date: "2024-01-15",
    min_price: "700",
    max_price: "1100",
    modal_price: "900"
  },
  {
    state: "Maharashtra",
    district: "Pune",
    market: "Pune APMC",
    commodity: "Tomato",
    variety: "Fresh",
    arrival_date: "2024-01-15",
    min_price: "2000",
    max_price: "4000",
    modal_price: "3000"
  },
  {
    state: "Maharashtra",
    district: "Mumbai",
    market: "Mumbai APMC",
    commodity: "Tomato",
    variety: "Fresh",
    arrival_date: "2024-01-15",
    min_price: "2200",
    max_price: "4200",
    modal_price: "3200"
  },
  {
    state: "Karnataka",
    district: "Bangalore",
    market: "Bangalore APMC",
    commodity: "Tomato",
    variety: "Fresh",
    arrival_date: "2024-01-15",
    min_price: "1800",
    max_price: "3800",
    modal_price: "2800"
  },
  
  // Additional states and crops for comprehensive coverage
  
  // Gujarat
  {
    state: "Gujarat",
    district: "Ahmedabad",
    market: "Ahmedabad APMC",
    commodity: "Wheat",
    variety: "Lokwan",
    arrival_date: "2024-12-15",
    min_price: "2500",
    max_price: "3100",
    modal_price: "2800"
  },
  {
    state: "Gujarat",
    district: "Surat",
    market: "Surat APMC",
    commodity: "Rice",
    variety: "Basmati",
    arrival_date: "2024-12-15",
    min_price: "3800",
    max_price: "4800",
    modal_price: "4300"
  },
  {
    state: "Gujarat",
    district: "Vadodara",
    market: "Vadodara APMC",
    commodity: "Onion",
    variety: "Red Onion",
    arrival_date: "2024-12-15",
    min_price: "1700",
    max_price: "2700",
    modal_price: "2200"
  },
  
  // Rajasthan
  {
    state: "Rajasthan",
    district: "Jaipur",
    market: "Jaipur APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-12-15",
    min_price: "2600",
    max_price: "3200",
    modal_price: "2900"
  },
  {
    state: "Rajasthan",
    district: "Jodhpur",
    market: "Jodhpur APMC",
    commodity: "Bajra",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "1800",
    max_price: "2200",
    modal_price: "2000"
  },
  {
    state: "Rajasthan",
    district: "Udaipur",
    market: "Udaipur APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1600",
    max_price: "2000",
    modal_price: "1800"
  },
  
  // Madhya Pradesh
  {
    state: "Madhya Pradesh",
    district: "Indore",
    market: "Indore APMC",
    commodity: "Soybean",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "3200",
    max_price: "3800",
    modal_price: "3500"
  },
  {
    state: "Madhya Pradesh",
    district: "Bhopal",
    market: "Bhopal APMC",
    commodity: "Wheat",
    variety: "Lokwan",
    arrival_date: "2024-12-15",
    min_price: "2400",
    max_price: "3000",
    modal_price: "2700"
  },
  {
    state: "Madhya Pradesh",
    district: "Jabalpur",
    market: "Jabalpur APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3400",
    max_price: "4400",
    modal_price: "3900"
  },
  
  // West Bengal
  {
    state: "West Bengal",
    district: "Kolkata",
    market: "Kolkata APMC",
    commodity: "Rice",
    variety: "Gobindobhog",
    arrival_date: "2024-12-15",
    min_price: "4200",
    max_price: "5200",
    modal_price: "4700"
  },
  {
    state: "West Bengal",
    district: "Howrah",
    market: "Howrah APMC",
    commodity: "Potato",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "900",
    max_price: "1300",
    modal_price: "1100"
  },
  {
    state: "West Bengal",
    district: "Siliguri",
    market: "Siliguri APMC",
    commodity: "Tea",
    variety: "CTC",
    arrival_date: "2024-12-15",
    min_price: "180",
    max_price: "220",
    modal_price: "200"
  },
  
  // Bihar
  {
    state: "Bihar",
    district: "Patna",
    market: "Patna APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3600",
    max_price: "4600",
    modal_price: "4100"
  },
  {
    state: "Bihar",
    district: "Gaya",
    market: "Gaya APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-12-15",
    min_price: "2500",
    max_price: "3100",
    modal_price: "2800"
  },
  {
    state: "Bihar",
    district: "Bhagalpur",
    market: "Bhagalpur APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1700",
    max_price: "2100",
    modal_price: "1900"
  },
  
  // Andhra Pradesh
  {
    state: "Andhra Pradesh",
    district: "Vijayawada",
    market: "Vijayawada APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3500",
    max_price: "4500",
    modal_price: "4000"
  },
  {
    state: "Andhra Pradesh",
    district: "Guntur",
    market: "Guntur APMC",
    commodity: "Chilli",
    variety: "Red",
    arrival_date: "2024-12-15",
    min_price: "12000",
    max_price: "16000",
    modal_price: "14000"
  },
  {
    state: "Andhra Pradesh",
    district: "Kurnool",
    market: "Kurnool APMC",
    commodity: "Groundnut",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "4500",
    max_price: "5500",
    modal_price: "5000"
  },
  
  // Telangana
  {
    state: "Telangana",
    district: "Hyderabad",
    market: "Hyderabad APMC",
    commodity: "Rice",
    variety: "Basmati",
    arrival_date: "2024-12-15",
    min_price: "3700",
    max_price: "4700",
    modal_price: "4200"
  },
  {
    state: "Telangana",
    district: "Warangal",
    market: "Warangal APMC",
    commodity: "Cotton",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "5500",
    max_price: "6500",
    modal_price: "6000"
  },
  {
    state: "Telangana",
    district: "Karimnagar",
    market: "Karimnagar APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1600",
    max_price: "2000",
    modal_price: "1800"
  },
  
  // Kerala
  {
    state: "Kerala",
    district: "Thiruvananthapuram",
    market: "Thiruvananthapuram APMC",
    commodity: "Coconut",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "25",
    max_price: "35",
    modal_price: "30"
  },
  {
    state: "Kerala",
    district: "Kochi",
    market: "Kochi APMC",
    commodity: "Pepper",
    variety: "Black",
    arrival_date: "2024-12-15",
    min_price: "450",
    max_price: "550",
    modal_price: "500"
  },
  {
    state: "Kerala",
    district: "Kozhikode",
    market: "Kozhikode APMC",
    commodity: "Cardamom",
    variety: "Green",
    arrival_date: "2024-12-15",
    min_price: "1200",
    max_price: "1400",
    modal_price: "1300"
  },
  
  // Punjab
  {
    state: "Punjab",
    district: "Amritsar",
    market: "Amritsar APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-12-15",
    min_price: "2700",
    max_price: "3300",
    modal_price: "3000"
  },
  {
    state: "Punjab",
    district: "Jalandhar",
    market: "Jalandhar APMC",
    commodity: "Rice",
    variety: "Basmati",
    arrival_date: "2024-12-15",
    min_price: "3900",
    max_price: "4900",
    modal_price: "4400"
  },
  {
    state: "Punjab",
    district: "Patiala",
    market: "Patiala APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1800",
    max_price: "2200",
    modal_price: "2000"
  },
  
  // Haryana
  {
    state: "Haryana",
    district: "Gurgaon",
    market: "Gurgaon APMC",
    commodity: "Wheat",
    variety: "Lokwan",
    arrival_date: "2024-12-15",
    min_price: "2600",
    max_price: "3200",
    modal_price: "2900"
  },
  {
    state: "Haryana",
    district: "Faridabad",
    market: "Faridabad APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3800",
    max_price: "4800",
    modal_price: "4300"
  },
  {
    state: "Haryana",
    district: "Hisar",
    market: "Hisar APMC",
    commodity: "Cotton",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "5200",
    max_price: "6200",
    modal_price: "5700"
  },
  
  // Odisha
  {
    state: "Odisha",
    district: "Bhubaneswar",
    market: "Bhubaneswar APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3400",
    max_price: "4400",
    modal_price: "3900"
  },
  {
    state: "Odisha",
    district: "Cuttack",
    market: "Cuttack APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1500",
    max_price: "1900",
    modal_price: "1700"
  },
  {
    state: "Odisha",
    district: "Sambalpur",
    market: "Sambalpur APMC",
    commodity: "Cotton",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "5400",
    max_price: "6400",
    modal_price: "5900"
  },
  
  // Assam
  {
    state: "Assam",
    district: "Guwahati",
    market: "Guwahati APMC",
    commodity: "Tea",
    variety: "CTC",
    arrival_date: "2024-12-15",
    min_price: "190",
    max_price: "230",
    modal_price: "210"
  },
  {
    state: "Assam",
    district: "Dibrugarh",
    market: "Dibrugarh APMC",
    commodity: "Rice",
    variety: "Aromatic",
    arrival_date: "2024-12-15",
    min_price: "3800",
    max_price: "4800",
    modal_price: "4300"
  },
  {
    state: "Assam",
    district: "Jorhat",
    market: "Jorhat APMC",
    commodity: "Mustard",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "4200",
    max_price: "5200",
    modal_price: "4700"
  },
  
  // Jharkhand
  {
    state: "Jharkhand",
    district: "Ranchi",
    market: "Ranchi APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3300",
    max_price: "4300",
    modal_price: "3800"
  },
  {
    state: "Jharkhand",
    district: "Jamshedpur",
    market: "Jamshedpur APMC",
    commodity: "Wheat",
    variety: "Lokwan",
    arrival_date: "2024-12-15",
    min_price: "2400",
    max_price: "3000",
    modal_price: "2700"
  },
  {
    state: "Jharkhand",
    district: "Dhanbad",
    market: "Dhanbad APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1600",
    max_price: "2000",
    modal_price: "1800"
  },
  
  // Chhattisgarh
  {
    state: "Chhattisgarh",
    district: "Raipur",
    market: "Raipur APMC",
    commodity: "Rice",
    variety: "Sona Masuri",
    arrival_date: "2024-12-15",
    min_price: "3200",
    max_price: "4200",
    modal_price: "3700"
  },
  {
    state: "Chhattisgarh",
    district: "Bilaspur",
    market: "Bilaspur APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-12-15",
    min_price: "2300",
    max_price: "2900",
    modal_price: "2600"
  },
  {
    state: "Chhattisgarh",
    district: "Durg",
    market: "Durg APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1500",
    max_price: "1900",
    modal_price: "1700"
  },
  
  // Himachal Pradesh
  {
    state: "Himachal Pradesh",
    district: "Shimla",
    market: "Shimla APMC",
    commodity: "Apple",
    variety: "Red Delicious",
    arrival_date: "2024-12-15",
    min_price: "12000",
    max_price: "16000",
    modal_price: "14000"
  },
  {
    state: "Himachal Pradesh",
    district: "Kullu",
    market: "Kullu APMC",
    commodity: "Apple",
    variety: "Golden Delicious",
    arrival_date: "2024-12-15",
    min_price: "11000",
    max_price: "15000",
    modal_price: "13000"
  },
  {
    state: "Himachal Pradesh",
    district: "Mandi",
    market: "Mandi APMC",
    commodity: "Maize",
    variety: "Yellow",
    arrival_date: "2024-12-15",
    min_price: "1700",
    max_price: "2100",
    modal_price: "1900"
  },
  
  // Uttarakhand
  {
    state: "Uttarakhand",
    district: "Dehradun",
    market: "Dehradun APMC",
    commodity: "Rice",
    variety: "Basmati",
    arrival_date: "2024-12-15",
    min_price: "4000",
    max_price: "5000",
    modal_price: "4500"
  },
  {
    state: "Uttarakhand",
    district: "Haridwar",
    market: "Haridwar APMC",
    commodity: "Wheat",
    variety: "Sharbati",
    arrival_date: "2024-12-15",
    min_price: "2500",
    max_price: "3100",
    modal_price: "2800"
  },
  {
    state: "Uttarakhand",
    district: "Roorkee",
    market: "Roorkee APMC",
    commodity: "Sugarcane",
    variety: "Fresh",
    arrival_date: "2024-12-15",
    min_price: "280",
    max_price: "320",
    modal_price: "300"
  }
]

export const fetchMockData = async (filters: Record<string, string> = {}): Promise<MandiRecord[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  let filteredData = [...mockMandiData]
  
  // Apply filters
  if (filters["filters[state]"]) {
    const stateFilter = filters["filters[state]"].toLowerCase()
    filteredData = filteredData.filter(record => 
      record.state.toLowerCase().includes(stateFilter)
    )
  }
  
  if (filters["filters[commodity]"]) {
    const commodityFilter = filters["filters[commodity]"].toLowerCase()
    filteredData = filteredData.filter(record => 
      record.commodity.toLowerCase().includes(commodityFilter)
    )
  }
  
  return filteredData
}
