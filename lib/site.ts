/**
 * Single source of truth for church details.
 * Items marked TODO are placeholders — update them with the church's
 * real details and every page updates automatically.
 */
export const site = {
  name: "Merciful Global Prayer Ministry",
  shortName: "MGPM",
  tagline: "Sanctuary of Answered Prayers",
  mission:
    "Proclaiming the salvation of Jesus Christ and raising a people of prevailing prayer to the ends of the earth.",
  address: {
    line1: "9, Olarewaju Close, Iju Ishaga",
    line2: "Oke Aro Road, opposite Barachel College",
    city: "Lagos",
    country: "Nigeria",
  },
  // Address string used for the Google Maps embed and directions link.
  mapQuery: "9 Olarewaju Close, Iju Ishaga, Oke Aro Road, Lagos, Nigeria",
  founder: {
    name: "Dr. Bishop Stephen Ogundileyele",
    title: "Founder & Presiding Bishop",
    photo: "/founder.jpg",
  },
  logo: "/logo.png",
  facebook: "https://www.facebook.com/profile.php?id=61565436254574",
  phones: [
    { display: "0803 307 1836", tel: "+2348033071836" },
    { display: "0802 356 1970", tel: "+2348023561970" },
  ],
  email: "mercifulstephen55@gmail.com",
  // TODO: add start times for each activity once confirmed.
  weekly: [
    {
      day: "Sunday",
      name: "Worship & Celebration Service", // TODO: confirm official name & time
      note: "Word, worship and testimonies of answered prayers.",
    },
    {
      day: "Monday",
      name: "Counseling",
      note: "Meet privately with the pastoral team for guidance and prayer.",
    },
    {
      day: "Tuesday",
      name: "Bible Mirror",
      note: "Searching the Scriptures — seeing ourselves in the mirror of God's Word.",
    },
    {
      day: "Wednesday",
      name: "1 Hour With God",
      note: "An hour set apart in God's presence — worship and prayer.",
    },
    {
      day: "Thursday",
      name: "I Received Mine (Mo Ri Temi Gba)",
      note: "A service of faith and testimony — laying hold of answered prayers.",
    },
    {
      day: "Saturday",
      name: "Workers' Training",
      note: "Equipping workers for service in God's house.",
    },
  ],
  monthly: [
    {
      when: "Every 2nd Friday",
      name: "Women's Vigil",
      note: "A night of prayer for women.",
    },
    {
      when: "Every last Friday",
      name: "General Vigil",
      note: "An all-night prayer meeting for the whole church.",
    },
  ],
  photos: {
    ministration: "/ministry-1.jpg",
    congregation: "/ministry-2.jpg",
    youth: "/youth.jpg",
  },
} as const;
