import { Alert, Platform, Text, View } from "react-native";
import moment from "moment";



export const isIOS: boolean = Platform.OS === "ios";
export const delay = (ms: number) => new Promise((resolve: any) => setTimeout(resolve, ms));

export const emptyFunction = (): void => { };
export function capitalizeFirstLetter(str: string) {
  if (str.length === 0) {
    return "";
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Tab bar icon function

// String helpers
export const truncateText = (text: string, maxLength: number): string => {
  if (!text || text === "") return "";
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

export const formatedDate = (isoDateString: string): string => {
  if (!isoDateString) return "";
  return moment(isoDateString).format("DD/MM/YYYY");
};

export const formateApiDate = (isoDateString: string): string => {
  if (!isoDateString) return "";
  return moment(isoDateString).format("YYYY-MM-DD");
};

// Media functions

export const calculateTotalPrice = (cartItems: Array<{ price: number; quantity: number }> = []): string => {
  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(String(item?.price || 0));
    const qty = item?.quantity || 0;
    return sum + price * qty;
  }, 0);
  return total.toFixed(2);
};

// Phone formatting
export const formatMaskedPhone = (phone: string): string => {
  const cleaned = phone?.replace(/\D/g, "");
  if (cleaned.length >= 12 && cleaned.startsWith("92")) {
    const areaCode = cleaned.slice(2, 5);
    const nextDigits = cleaned.slice(5, 7);
    return `+92 ${areaCode} ${nextDigits}*****`;
  }
  return phone;
};


export const formatDeliveredDate = (dateString: string): string =>
  moment(dateString).format("MMM D, YYYY h:mm a");


export const formatTimeAMPM = (timestamp: any) => {
  if (!timestamp) return ''; // Handle null or undefined timestamp
  const date = timestamp.toDate(); // Convert Firestore Timestamp to JS Date
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true, // Enable 12-hour format with AM/PM
  });
};
const fileTypes = {
  videos: [".mp4", ".avi", ".webm", ".mov"],
  images: [".jpeg", ".jpg", "png", "gif"],
  audios: [".wav", ".mp3", ".m4a"]
}


export function checkTypeAll(file: any) {
  // console.log("file >>>",file);
  // return
  if (!file) {
    return null
  }
  file = file?.toLowerCase()
  if (fileTypes["videos"].some(x => file?.endsWith(x))) return "video"
  else if (fileTypes["images"].some(x => file?.endsWith(x))) return "image"
  else if (fileTypes["audios"].some(x => file?.endsWith(x))) return "audio"
  else if (file?.endsWith(".pdf")) return "pdf"
  else return "file"
}



// utils/cleanParams.ts
export const cleanParams = (params?: Record<string, any>) => {
  if (!params) return {};

  return Object.fromEntries(
    Object.entries(params).filter(([_, value]) => {
      // Exclude null, undefined, empty string (including spaces)
      if (value === null || value === undefined) return false;
      if (typeof value === "string" && value.trim() === "") return false;
      return true;
    })
  );
};

export const getLastMessage = (chat: any) => {
  // console.log("chat :::::::", chat);
  if (!chat) return "📝 No message available";
  switch (chat.contentType) {
    case "file":
      return "📁 File shared";
    case "contact":
      return "📇 Contact shared";
    case "video":
      return "🎥 Video shared";
    case "image":
      return "🖼️ Image shared";
    case "current_location":
      return "📍 Location shared";
    case "live_location":
      return "📍 Live location shared";
    case "audio":
      return "🎵 Audio message";
    case "link":
      return "🔗 Link shared";
    default:
      return chat.content || "📝 No message available";
  }
};

export const formatDate = (dateString?: string) => {
  if (!dateString) return ""
  const date = new Date(dateString)
  const now = new Date()

  const isToday = date.toDateString() === now.toDateString()

  const options: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "numeric",
    hour12: true
  }

  return `${isToday ? "Today" : date.toLocaleDateString()} , ${date.toLocaleTimeString([], options)}`
}
