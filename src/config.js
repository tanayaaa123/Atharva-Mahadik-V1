// Site settings. Paste the client's YouTube link below (watch, youtu.be or embed links all work).
export const config = {
  videoUrl: "https://youtu.be/FSNOtTXtE_c?si=m0k1jlMxrfpjdA7q",
  contactEmail: "contact@example.com",
};

export function youtubeId(url = "") {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
