/* ==========================================================================
   PULSE SOCIAL MEDIA - PERSISTENT DATABASE ENGINE (LocalStorage ORM)
   ========================================================================== */

const DB_KEY = "pulse_social_db_v5";

// Default Initial Mock Data
const initialDB = {
  currentUser: {
    id: "u_ayush",
    username: "ayush_dev",
    fullName: "Ayush Tiwari",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    bio: "Full Stack Architect & UI Designer 🚀 | Building modern web apps",
    followers: 48200,
    following: 620,
    postsCount: 142
  },
  stories: [
    { id: "s1", user: "sarah_w", name: "Sarah", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80" },
    { id: "s2", user: "dev_alex", name: "Alex", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
    { id: "s3", user: "elena_ux", name: "Elena", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80" },
    { id: "s4", user: "tech_guru", name: "Marc", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
    { id: "s5", user: "nina_art", name: "Nina", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80" },
    { id: "s6", user: "jake_photo", name: "Jake", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80" },
    { id: "s7", user: "clara_dev", name: "Clara", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" },
    { id: "s8", user: "maya_travel", name: "Maya", avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80" }
  ],
  posts: [
    {
      id: "p_101",
      author: {
        id: "u_sarah",
        username: "sarah_designs",
        fullName: "Sarah Jenkins",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        verified: true
      },
      timeAgo: "2 hours ago",
      timestamp: Date.now() - 7200000,
      caption: "Designing modern glassmorphic dashboards for high-frequency trading platforms. What do you think of this aesthetic? 🚀✨ #UIUX #ProductDesign #Frontend",
      mediaUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
      likesCount: 1420,
      isLiked: false,
      isSaved: false,
      comments: [
        { id: "c1", user: "dev_alex", text: "The color contrast and shadow depth is on point! 🔥", time: "1h ago" },
        { id: "c2", user: "elena_ux", text: "Are you using Figma or Penpot for the micro-interactions?", time: "45m ago" }
      ]
    },
    {
      id: "p_102",
      author: {
        id: "u_alex",
        username: "dev_alex",
        fullName: "Alex Rivera",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        verified: false
      },
      timeAgo: "5 hours ago",
      timestamp: Date.now() - 18000000,
      caption: "Late night coding session optimizing PostgreSQL partitioned indexes and Redis fan-out queues. Scale is thrilling! ⚡☕ #CodingLife #Backend #PostgreSQL #Tech",
      mediaUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
      likesCount: 890,
      isLiked: true,
      isSaved: true,
      comments: [
        { id: "c3", user: "ayush_dev", text: "UUIDv7 with B-tree indexes makes time-series queries super fast!", time: "2h ago" }
      ]
    }
  ],
  reels: [
    {
      id: "reel_1",
      author: {
        username: "clara_dev",
        fullName: "Clara Davis",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Insane cinematic color grading in DaVinci Resolve! 🔥🎥 #Filmmaking #ColorGrade #Cinematic #Reels",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      filter: "clarendon",
      textOverlay: "Color Grading Magic 🎨",
      audioTrack: "Cinematic Blaze Drop · Trending",
      likesCount: 48920,
      commentsCount: 1450,
      isLiked: true
    },
    {
      id: "reel_2",
      author: {
        username: "dev_alex",
        fullName: "Alex Rivera",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Building smooth 60fps animations with CSS & WebGL ✨ #Frontend #Animation #Tech",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-screen-close-up-1728-large.mp4",
      filter: "cyberpunk",
      textOverlay: "60 FPS Web Animations 🚀",
      audioTrack: "Cyberpunk Beat · clara_dev",
      likesCount: 15420,
      commentsCount: 612,
      isLiked: false
    },
    {
      id: "reel_3",
      author: {
        username: "maya_travel",
        fullName: "Maya Lin",
        avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Escape to the mountain peaks and blue lakes 🏞️ Where is your dream destination? #Travel #Nature #Wanderlust",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      filter: "vintage",
      textOverlay: "Mountain Peak Escape 🏔️",
      audioTrack: "Chill Ambient Vibes · Maya",
      likesCount: 32890,
      commentsCount: 2840,
      isLiked: true
    },
    {
      id: "reel_4",
      author: {
        username: "david_kim",
        fullName: "David Kim",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Midnight fun & city light trails! 🌃 Night drives with good music hits different. #NightDrive #TokyoVibes #Chill",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      filter: "clarendon",
      textOverlay: "Neon City Rides 🌃",
      audioTrack: "Tokyo Drift Lofi Beat · Viral",
      likesCount: 64450,
      commentsCount: 3230,
      isLiked: false
    },
    {
      id: "reel_5",
      author: {
        username: "sarah_designs",
        fullName: "Sarah Jenkins",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Morning coffee brewing aesthetics ☕ Starting the product sprint right! #CoffeeTime #Design #MorningRoutine",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-coffee-maker-making-coffee-1209-large.mp4",
      filter: "vintage",
      textOverlay: "Morning Espresso Ritual ☕",
      audioTrack: "Cafe Morning Jazz · Sarah",
      likesCount: 19610,
      commentsCount: 920,
      isLiked: true
    },
    {
      id: "reel_6",
      author: {
        username: "tech_guru",
        fullName: "Marc Vance",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Real-time AI data visualization and fast rendering 📈⚡ Scale is thrilling! #AI #Fintech #Quantum",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
      filter: "noir",
      textOverlay: "Algorithmic Flow 📈",
      audioTrack: "Synthwave Pulse 2026 · Marc",
      likesCount: 28340,
      commentsCount: 1680,
      isLiked: true
    },
    {
      id: "reel_7",
      author: {
        username: "jessica_ui",
        fullName: "Jessica Fox",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Motion design principles for 2026 apps 📱 Micro-interactions that delight users! #UIUX #DesignSystem",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      filter: "clarendon",
      textOverlay: "Micro-Interactions ✨",
      audioTrack: "Modern Minimal Beat · Jessica",
      likesCount: 41200,
      commentsCount: 1890,
      isLiked: false
    },
    {
      id: "reel_8",
      author: {
        username: "jake_photo",
        fullName: "Jake Roberts",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80"
      },
      caption: "Golden hour waves rolling in 🌅 Keep calm and listen to the tide. #OceanVibes #Peaceful #Sunset",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4",
      filter: "vintage",
      textOverlay: "Ocean Therapy 🌊",
      audioTrack: "Golden Waves Ambient · Jake",
      likesCount: 52100,
      commentsCount: 2140,
      isLiked: true
    }
  ],
  conversations: [
    {
      id: "conv_sarah",
      user: {
        id: "u_sarah",
        username: "sarah_designs",
        fullName: "Sarah Jenkins",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        isOnline: true
      },
      lastMessage: "Let's review the new Figma components!",
      lastMessageTime: "10:45 AM",
      unreadCount: 1,
      messages: [
        { id: "m1", senderId: "u_sarah", text: "Hey Ayush! Did you get a chance to check the new UI design tokens?", timestamp: "10:30 AM" },
        { id: "m2", senderId: "u_ayush", text: "Yes Sarah! The glassmorphism and contrast ratio look amazing.", timestamp: "10:35 AM" },
        { id: "m3", senderId: "u_sarah", text: "Awesome! Let's review the new Figma components whenever you're free.", timestamp: "10:45 AM" }
      ]
    },
    {
      id: "conv_alex",
      user: {
        id: "u_alex",
        username: "dev_alex",
        fullName: "Alex Rivera",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        isOnline: true
      },
      lastMessage: "Let's hop on a quick call.",
      lastMessageTime: "Yesterday",
      unreadCount: 0,
      messages: [
        { id: "m10", senderId: "u_alex", text: "Hey bro, the PostgreSQL partition migration is completed.", timestamp: "Yesterday" },
        { id: "m11", senderId: "u_ayush", text: "Great work! Any performance bottlenecks?", timestamp: "Yesterday" },
        { id: "m12", senderId: "u_alex", text: "None! Queries execute in <4ms. Let's hop on a quick call.", timestamp: "Yesterday" }
      ]
    },
    {
      id: "conv_elena",
      user: {
        id: "u_elena",
        username: "elena_ux",
        fullName: "Elena Rostova",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
        isOnline: false
      },
      lastMessage: "Thanks for sharing the repository!",
      lastMessageTime: "2 days ago",
      unreadCount: 0,
      messages: [
        { id: "m20", senderId: "u_ayush", text: "Elena, I pushed the updated code for Reels Editor.", timestamp: "2 days ago" },
        { id: "m21", senderId: "u_elena", text: "Thanks for sharing the repository!", timestamp: "2 days ago" }
      ]
    }
  ],
  notifications: [
    {
      id: "notif_1",
      type: "like",
      user: {
        username: "sarah_designs",
        fullName: "Sarah Jenkins",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
      },
      text: "liked your post: <i>Designing modern glassmorphic dashboards...</i>",
      previewMedia: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=150&auto=format&fit=crop&q=80",
      timeAgo: "10m ago",
      isRead: false
    },
    {
      id: "notif_2",
      type: "comment",
      user: {
        username: "dev_alex",
        fullName: "Alex Rivera",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
      },
      text: "commented: <b>\"The color contrast and shadow depth is on point! 🔥\"</b>",
      previewMedia: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=150&auto=format&fit=crop&q=80",
      timeAgo: "45m ago",
      isRead: false
    },
    {
      id: "notif_3",
      type: "follow",
      user: {
        username: "david_kim",
        fullName: "David Kim",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80"
      },
      text: "started following you.",
      timeAgo: "2h ago",
      isRead: false,
      hasFollowBack: true,
      isFollowing: false
    },
    {
      id: "notif_4",
      type: "reel",
      user: {
        username: "clara_dev",
        fullName: "Clara Davis",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
      },
      text: "tagged you in a new reel: <b>\"Building smooth 60fps animations\"</b>",
      previewMedia: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      timeAgo: "5h ago",
      isRead: true
    },
    {
      id: "notif_5",
      type: "call",
      user: {
        username: "elena_ux",
        fullName: "Elena Rostova",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
      },
      text: "missed video call from Elena.",
      timeAgo: "1d ago",
      isRead: true
    }
  ]
};

// Database Manager Class
class DatabaseManager {
  constructor() {
    this.data = this.loadDB();
  }

  loadDB() {
    try {
      const saved = localStorage.getItem(DB_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.reels || parsed.reels.length < 8) {
          parsed.reels = initialDB.reels;
          this.saveDB(parsed);
        }
        return parsed;
      }
    } catch (e) {
      console.error("Failed to load data from localStorage", e);
    }
    this.saveDB(initialDB);
    return JSON.parse(JSON.stringify(initialDB));
  }

  saveDB(dataToSave) {
    try {
      const toSave = dataToSave || this.data;
      localStorage.setItem(DB_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.error("Failed to save data to localStorage", e);
    }
  }

  // --- POSTS OPERATIONS ---
  getPosts() {
    return this.data.posts || [];
  }

  addPost(postData) {
    const newPost = {
      id: "p_" + Date.now(),
      author: this.data.currentUser,
      timeAgo: "Just now",
      timestamp: Date.now(),
      caption: postData.caption || "",
      mediaUrl: postData.mediaUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
      likesCount: 1,
      isLiked: true,
      isSaved: false,
      comments: []
    };

    this.data.posts.unshift(newPost);
    this.data.currentUser.postsCount += 1;
    this.saveDB();
    return newPost;
  }

  toggleLike(postId) {
    const post = this.data.posts.find(p => p.id === postId);
    if (!post) return null;

    post.isLiked = !post.isLiked;
    post.likesCount += post.isLiked ? 1 : -1;
    this.saveDB();
    return post;
  }

  toggleSave(postId) {
    const post = this.data.posts.find(p => p.id === postId);
    if (!post) return null;

    post.isSaved = !post.isSaved;
    this.saveDB();
    return post;
  }

  addComment(postId, text) {
    const post = this.data.posts.find(p => p.id === postId);
    if (!post || !text.trim()) return null;

    const newComment = {
      id: "c_" + Date.now(),
      user: this.data.currentUser.username,
      text: text.trim(),
      time: "Just now"
    };

    post.comments.push(newComment);
    this.saveDB();
    return newComment;
  }

  // --- REELS OPERATIONS ---
  getReels() {
    return this.data.reels || [];
  }

  addReel(reelData) {
    const newReel = {
      id: "reel_" + Date.now(),
      author: {
        username: this.data.currentUser.username,
        fullName: this.data.currentUser.fullName,
        avatar: this.data.currentUser.avatar
      },
      caption: reelData.caption || "New Reel ✨ #PulseReels",
      videoUrl: reelData.videoUrl,
      filter: reelData.filter || "normal",
      textOverlay: reelData.textOverlay || "",
      audioTrack: reelData.audioTrack || "Original Audio · " + this.data.currentUser.username,
      likesCount: 1,
      commentsCount: 0,
      isLiked: true
    };

    this.data.reels.unshift(newReel);
    this.saveDB();
    return newReel;
  }

  toggleReelLike(reelId) {
    const reel = this.data.reels.find(r => r.id === reelId);
    if (!reel) return null;

    reel.isLiked = !reel.isLiked;
    reel.likesCount += reel.isLiked ? 1 : -1;
    this.saveDB();
    return reel;
  }

  // --- CHAT OPERATIONS ---
  getConversations() {
    return this.data.conversations || [];
  }

  getConversation(convId) {
    return this.data.conversations.find(c => c.id === convId);
  }

  sendMessage(convId, text) {
    const conv = this.getConversation(convId);
    if (!conv || !text.trim()) return null;

    const newMsg = {
      id: "msg_" + Date.now(),
      senderId: this.data.currentUser.id,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    conv.messages.push(newMsg);
    conv.lastMessage = text.trim();
    conv.lastMessageTime = "Just now";
    this.saveDB();
    return newMsg;
  }

  receiveMessage(convId, text) {
    const conv = this.getConversation(convId);
    if (!conv || !text.trim()) return null;

    const newMsg = {
      id: "msg_" + Date.now(),
      senderId: conv.user.id,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    conv.messages.push(newMsg);
    conv.lastMessage = text.trim();
    conv.lastMessageTime = "Just now";
    this.saveDB();
    return newMsg;
  }

  // --- NOTIFICATIONS OPERATIONS ---
  getNotifications() {
    return this.data.notifications || [];
  }

  getUnreadNotificationsCount() {
    return (this.data.notifications || []).filter(n => !n.isRead).length;
  }

  markAllNotificationsAsRead() {
    (this.data.notifications || []).forEach(n => n.isRead = true);
    this.saveDB();
  }

  markNotificationAsRead(notifId) {
    const notif = (this.data.notifications || []).find(n => n.id === notifId);
    if (notif) {
      notif.isRead = true;
      this.saveDB();
    }
  }

  toggleFollowBack(notifId) {
    const notif = (this.data.notifications || []).find(n => n.id === notifId);
    if (notif) {
      notif.isFollowing = !notif.isFollowing;
      this.saveDB();
    }
    return notif;
  }

  // --- STORIES & USERS ---
  getStories() {
    return this.data.stories || [];
  }

  getCurrentUser() {
    return this.data.currentUser;
  }

  resetAllData() {
    localStorage.removeItem(DB_KEY);
    this.data = JSON.parse(JSON.stringify(initialDB));
    this.saveDB();
    window.location.reload();
  }
}

// Global Singleton Instance
window.db = new DatabaseManager();
