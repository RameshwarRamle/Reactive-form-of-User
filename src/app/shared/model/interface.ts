

export interface User {
  userName: string;            
  userId: string;              
  userRole: string;           
  profileDescription: string;  
  profileImage: string;        

  skills: string[];            
  experienceYears: number;     
  isActive: boolean;          
  address: Address;            
}

export interface Address {
  current: Location;
  permanent: Location;
}

export interface Location {
  city: string;
  state: string;
  country: string;
  zipcode: string;
}