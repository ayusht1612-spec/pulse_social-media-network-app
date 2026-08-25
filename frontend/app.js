/* ==========================================================================
   PULSE SOCIAL MEDIA - COMPLETE APP CONTROLLER & REAL-TIME LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure DB is initialized
  if (!window.db) {
    console.error("DB Engine not loaded!");
    return;
  }

  // --- STATE ---
  let activeView = "feed"; // 'feed' | 'reels' | 'chat'
  let activeConversationId = "conv_sarah";
  let activeFilter = "normal";
  let activeTextColor = "#ffffff";
  let activeSpeed = 1.0;
  let callTimerInterval = null;
  let callSeconds = 0;
  let localMediaStream = null;
  let isMicMuted = false;
  let isCamOff = false;

  // --- DOM ELEMENTS ---
  const viewHomeFeed = document.getElementById("viewHomeFeed");
  const viewReels = document.getElementById("viewReels");
  const viewChat = document.getElementById("viewChat");

  // Navigation Buttons
  const navHomeTab = document.getElementById("navHomeTab");
  const navReelsTab = document.getElementById("navReelsTab");
  const navChatTab = document.getElementById("navChatTab");
  const sideTabFeed = document.getElementById("sideTabFeed");
  const sideTabReels = document.getElementById("sideTabReels");
  const sideTabChat = document.getElementById("sideTabChat");
  const sideTabReset = document.getElementById("sideTabReset");
  const brandHomeBtn = document.getElementById("brandHomeBtn");

  // Feed Elements
  const postsStream = document.getElementById("postsStream");
  const storiesTray = document.getElementById("storiesTray");
  const storyPrevBtn = document.getElementById("storyPrevBtn");
  const storyNextBtn = document.getElementById("storyNextBtn");
  const quickPostInput = document.getElementById("quickPostInput");
  const quickPostSubmit = document.getElementById("quickPostSubmit");
  const photoUploadBtn = document.getElementById("photoUploadBtn");
  const reelUploadBtn = document.getElementById("reelUploadBtn");

  // Dropdown & Modals
  const openCreateDropdownBtn = document.getElementById("openCreateDropdownBtn");
  const createMenuDropdown = document.getElementById("createMenuDropdown");
  const openPostModalMenu = document.getElementById("openPostModalMenu");
  const openReelsStudioMenu = document.getElementById("openReelsStudioMenu");
  const openReelStudioFromReels = document.getElementById("openReelStudioFromReels");
  
  const createPostModal = document.getElementById("createPostModal");
  const closeCreateModalBtn = document.getElementById("closeCreateModalBtn");
  const cancelPostBtn = document.getElementById("cancelPostBtn");
  const publishPostBtn = document.getElementById("publishPostBtn");
  const modalPostCaption = document.getElementById("modalPostCaption");
  const modalImageUrlInput = document.getElementById("modalImageUrlInput");

  // Reels Studio Elements
  const reelsStudioModal = document.getElementById("reelsStudioModal");
  const closeReelsStudioBtn = document.getElementById("closeReelsStudioBtn");
  const studioVideoPlayer = document.getElementById("studioVideoPlayer");
  const studioLiveTextOverlay = document.getElementById("studioLiveTextOverlay");
  const studioTextInput = document.getElementById("studioTextInput");
  const studioVideoFileInput = document.getElementById("studioVideoFileInput");
  const presetVideoSelect = document.getElementById("presetVideoSelect");
  const filterSwatches = document.getElementById("filterSwatches");
  const studioAudioSelect = document.getElementById("studioAudioSelect");
  const speedSelector = document.getElementById("speedSelector");
  const studioReelCaption = document.getElementById("studioReelCaption");
  const publishReelBtn = document.getElementById("publishReelBtn");
  const reelsStream = document.getElementById("reelsStream");

  // Chat Elements
  const chatConversationsList = document.getElementById("chatConversationsList");
  const chatMessagesContainer = document.getElementById("chatMessagesContainer");
  const chatMessageInput = document.getElementById("chatMessageInput");
  const sendChatMessageBtn = document.getElementById("sendChatMessageBtn");
  const chatHeaderAvatar = document.getElementById("chatHeaderAvatar");
  const chatHeaderName = document.getElementById("chatHeaderName");
  const chatHeaderStatus = document.getElementById("chatHeaderStatus");
  const startVoiceCallBtn = document.getElementById("startVoiceCallBtn");
  const startVideoCallBtn = document.getElementById("startVideoCallBtn");

  // Call Modal Elements
  const callModalOverlay = document.getElementById("callModalOverlay");
  const callPeerName = document.getElementById("callPeerName");
  const callDurationTimer = document.getElementById("callDurationTimer");
  const remoteAvatarImg = document.getElementById("remoteAvatarImg");
  const localWebcamStream = document.getElementById("localWebcamStream");
  const cameraOffPlaceholder = document.getElementById("cameraOffPlaceholder");
  const toggleMicBtn = document.getElementById("toggleMicBtn");
  const toggleCamBtn = document.getElementById("toggleCamBtn");
  const hangUpCallBtn = document.getElementById("hangUpCallBtn");
  const minimizeCallBtn = document.getElementById("minimizeCallBtn");

  // Other Elements
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const suggestionsList = document.getElementById("suggestionsList");

  // =========================================================================
  // 1. VIEW SWITCHING LOGIC (FEED / REELS / CHAT)
  // =========================================================================
  const mainWrapper = document.querySelector(".main-wrapper");

  function switchView(viewName) {
    activeView = viewName;
    
    // Hide all views
    viewHomeFeed.classList.remove("active-view");
    viewReels.classList.remove("active-view");
    viewChat.classList.remove("active-view");

    // Toggle main-wrapper class for right sidebar display
    if (mainWrapper) {
      mainWrapper.classList.remove("view-feed", "view-reels", "view-chat");
      mainWrapper.classList.add(`view-${viewName}`);
    }

    // Remove active from nav buttons
    [navHomeTab, navReelsTab, navChatTab, sideTabFeed, sideTabReels, sideTabChat].forEach(btn => {
      btn?.classList.remove("active");
    });

    if (viewName === "feed") {
      viewHomeFeed.classList.add("active-view");
      navHomeTab?.classList.add("active");
      sideTabFeed?.classList.add("active");
      renderFeed();
    } else if (viewName === "reels") {
      viewReels.classList.add("active-view");
      navReelsTab?.classList.add("active");
      sideTabReels?.classList.add("active");
      renderReels();
    } else if (viewName === "chat") {
      viewChat.classList.add("active-view");
      navChatTab?.classList.add("active");
      sideTabChat?.classList.add("active");
      renderChat();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Navigation Click Handlers
  navHomeTab?.addEventListener("click", () => switchView("feed"));
  sideTabFeed?.addEventListener("click", () => switchView("feed"));
  brandHomeBtn?.addEventListener("click", () => switchView("feed"));

  navReelsTab?.addEventListener("click", () => switchView("reels"));
  sideTabReels?.addEventListener("click", () => switchView("reels"));

  navChatTab?.addEventListener("click", () => switchView("chat"));
  sideTabChat?.addEventListener("click", () => switchView("chat"));

  sideTabReset?.addEventListener("click", () => {
    if (confirm("Reset all custom posts, reels, and chat messages to default sample data?")) {
      window.db.resetAllData();
    }
  });

  // Create Dropdown Trigger
  openCreateDropdownBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    createMenuDropdown.classList.toggle("show");
  });

  document.addEventListener("click", () => {
    createMenuDropdown.classList.remove("show");
  });

  openPostModalMenu?.addEventListener("click", () => {
    createPostModal.classList.add("open");
  });

  openReelsStudioMenu?.addEventListener("click", () => {
    openReelsStudio();
  });

  openReelStudioFromReels?.addEventListener("click", () => {
    openReelsStudio();
  });

  reelUploadBtn?.addEventListener("click", () => {
    openReelsStudio();
  });

  // =========================================================================
  // 2. STORIES SLIDER CAROUSEL
  // =========================================================================
  function updateStoryNavButtons() {
    if (!storiesTray || !storyPrevBtn || !storyNextBtn) return;
    const scrollLeft = storiesTray.scrollLeft;
    const maxScroll = storiesTray.scrollWidth - storiesTray.clientWidth;

    if (scrollLeft <= 5) {
      storyPrevBtn.classList.add("hidden");
    } else {
      storyPrevBtn.classList.remove("hidden");
    }

    if (scrollLeft >= maxScroll - 5) {
      storyNextBtn.classList.add("hidden");
    } else {
      storyNextBtn.classList.remove("hidden");
    }
  }

  if (storyPrevBtn && storyNextBtn && storiesTray) {
    storyPrevBtn.addEventListener("click", () => {
      storiesTray.scrollBy({ left: -260, behavior: "smooth" });
    });
    storyNextBtn.addEventListener("click", () => {
      storiesTray.scrollBy({ left: 260, behavior: "smooth" });
    });
    storiesTray.addEventListener("scroll", updateStoryNavButtons);
    window.addEventListener("resize", updateStoryNavButtons);
  }

  function renderStories() {
    const stories = window.db.getStories();
    const existingMyStory = storiesTray.querySelector(".my-story");
    storiesTray.innerHTML = "";
    if (existingMyStory) storiesTray.appendChild(existingMyStory);

    stories.forEach(story => {
      const item = document.createElement("div");
      item.className = "story-item";
      item.innerHTML = `
        <div class="story-avatar-wrap">
          <img src="${story.avatar}" alt="${story.name}" loading="lazy">
        </div>
        <span>${story.name}</span>
      `;
      item.addEventListener("click", () => {
        alert(`Viewing story of @${story.user}`);
      });
      storiesTray.appendChild(item);
    });

    setTimeout(updateStoryNavButtons, 100);
  }

  // =========================================================================
  // 3. POSTS FEED & INTERACTIONS (PERSISTENT WITH DB.JS)
  // =========================================================================
  function formatCaption(caption) {
    return caption.replace(/(#\w+)/g, '<span class="hashtag">$1</span>');
  }

  function renderFeed() {
    const posts = window.db.getPosts();
    postsStream.innerHTML = "";

    posts.forEach(post => {
      const postCard = document.createElement("article");
      postCard.className = "post-card";
      postCard.id = `card_${post.id}`;

      postCard.innerHTML = `
        <div class="post-header">
          <div class="post-author">
            <img src="${post.author.avatar}" alt="${post.author.fullName}" class="avatar avatar-sm">
            <div class="author-info">
              <h4>${post.author.fullName} ${post.author.verified ? '<i class="ri-verified-badge-fill verified-icon"></i>' : ''}</h4>
              <span class="post-time">${post.timeAgo}</span>
            </div>
          </div>
          <button class="post-more-btn"><i class="ri-more-fill"></i></button>
        </div>

        <div class="post-media-container" data-post-id="${post.id}">
          <img src="${post.mediaUrl}" alt="Post Media" loading="lazy">
          <i class="ri-heart-fill heart-pop"></i>
        </div>

        <div class="post-actions">
          <div class="actions-left">
            <button class="action-btn like-btn ${post.isLiked ? 'liked' : ''}" data-post-id="${post.id}">
              <i class="${post.isLiked ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
            </button>
            <button class="action-btn comment-focus-btn" data-post-id="${post.id}">
              <i class="ri-chat-3-line"></i>
            </button>
            <button class="action-btn share-btn" data-post-id="${post.id}">
              <i class="ri-send-plane-line"></i>
            </button>
          </div>
          <button class="action-btn save-btn ${post.isSaved ? 'saved' : ''}" data-post-id="${post.id}">
            <i class="${post.isSaved ? 'ri-bookmark-fill' : 'ri-bookmark-line'}"></i>
          </button>
        </div>

        <div class="post-details">
          <div class="post-likes-count" id="likes_count_${post.id}">
            ${post.likesCount.toLocaleString()} likes
          </div>
          <div class="post-caption">
            <span class="caption-author">${post.author.username}</span>
            ${formatCaption(post.caption)}
          </div>
          <div class="comments-list" id="comments_list_${post.id}">
            ${(post.comments || []).map(c => `
              <div class="comment-item">
                <span class="comment-user">${c.user}</span>
                <span class="comment-text">${c.text}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="add-comment-box">
          <input type="text" placeholder="Add a comment..." class="comment-input" data-post-id="${post.id}">
          <button class="post-comment-btn" data-post-id="${post.id}">Post</button>
        </div>
      `;

      setupPostEvents(postCard, post);
      postsStream.appendChild(postCard);
    });
  }

  function setupPostEvents(postCard, post) {
    const mediaContainer = postCard.querySelector(".post-media-container");
    const heartPop = postCard.querySelector(".heart-pop");
    const likeBtn = postCard.querySelector(".like-btn");
    const saveBtn = postCard.querySelector(".save-btn");
    const commentInput = postCard.querySelector(".comment-input");
    const commentPostBtn = postCard.querySelector(".post-comment-btn");
    const commentFocusBtn = postCard.querySelector(".comment-focus-btn");
    const shareBtn = postCard.querySelector(".share-btn");

    // Double-tap image to like
    let lastTap = 0;
    mediaContainer.addEventListener("click", () => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;
      if (tapLength < 300 && tapLength > 0) {
        heartPop.classList.add("animate");
        setTimeout(() => heartPop.classList.remove("animate"), 600);
        if (!post.isLiked) {
          window.db.toggleLike(post.id);
          renderFeed();
        }
      }
      lastTap = currentTime;
    });

    likeBtn.addEventListener("click", () => {
      window.db.toggleLike(post.id);
      renderFeed();
    });

    saveBtn.addEventListener("click", () => {
      window.db.toggleSave(post.id);
      renderFeed();
    });

    shareBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(window.location.href);
      alert("Post link copied to clipboard!");
    });

    commentFocusBtn.addEventListener("click", () => commentInput.focus());

    commentInput.addEventListener("input", (e) => {
      if (e.target.value.trim().length > 0) commentPostBtn.classList.add("active");
      else commentPostBtn.classList.remove("active");
    });

    const handleCommentAdd = () => {
      const text = commentInput.value.trim();
      if (!text) return;
      window.db.addComment(post.id, text);
      renderFeed();
    };

    commentPostBtn.addEventListener("click", handleCommentAdd);
    commentInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleCommentAdd();
    });
  }

  // Quick Post Creator
  quickPostSubmit?.addEventListener("click", () => {
    const val = quickPostInput.value.trim();
    if (!val) return;
    window.db.addPost({ caption: val });
    quickPostInput.value = "";
    renderFeed();
  });

  quickPostInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") quickPostSubmit.click();
  });

  // Modal Post Creation
  photoUploadBtn?.addEventListener("click", () => createPostModal.classList.add("open"));
  closeCreateModalBtn?.addEventListener("click", () => createPostModal.classList.remove("open"));
  cancelPostBtn?.addEventListener("click", () => createPostModal.classList.remove("open"));

  // Preset images in modal
  document.querySelectorAll(".preset-img-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      modalImageUrlInput.value = btn.dataset.url;
    });
  });

  publishPostBtn?.addEventListener("click", () => {
    const caption = modalPostCaption.value.trim();
    const mediaUrl = modalImageUrlInput.value.trim();
    window.db.addPost({ caption, mediaUrl });
    createPostModal.classList.remove("open");
    modalPostCaption.value = "";
    modalImageUrlInput.value = "";
    renderFeed();
  });

  // =========================================================================
  // 4. REELS FEED & REELS VIDEO STUDIO (INSTAGRAM/FACEBOOK STYLE)
  // =========================================================================
  function renderReels() {
    const reels = window.db.getReels();
    reelsStream.innerHTML = "";

    reels.forEach(reel => {
      const card = document.createElement("div");
      card.className = "reel-card";
      card.innerHTML = `
        <video src="${reel.videoUrl}" class="filter-${reel.filter || 'normal'}" loop playsinline autoplay muted></video>
        
        <div class="reel-overlay-content">
          <div class="reel-top-bar">
            <span class="reel-audio-pill"><i class="ri-music-2-fill"></i> ${reel.audioTrack}</span>
          </div>

          ${reel.textOverlay ? `<div class="reel-live-text-banner">${reel.textOverlay}</div>` : ''}

          <div class="reel-bottom-info">
            <div class="reel-details">
              <div class="reel-creator">
                <img src="${reel.author.avatar}" alt="Avatar" class="avatar avatar-sm">
                <h4>@${reel.author.username}</h4>
                <span class="reel-follow-tag">Follow</span>
              </div>
              <p class="reel-caption-text">${formatCaption(reel.caption)}</p>
            </div>

            <div class="reel-side-actions">
              <button class="reel-action-btn like-reel-btn ${reel.isLiked ? 'liked' : ''}" data-id="${reel.id}">
                <i class="${reel.isLiked ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
                <span>${reel.likesCount.toLocaleString()}</span>
              </button>
              <button class="reel-action-btn">
                <i class="ri-chat-3-line"></i>
                <span>${reel.commentsCount || 0}</span>
              </button>
              <button class="reel-action-btn">
                <i class="ri-send-plane-line"></i>
                <span>Share</span>
              </button>
              <div class="spinning-audio-disc">
                <img src="${reel.author.avatar}" alt="Audio">
              </div>
            </div>
          </div>
        </div>
      `;

      // Reel Double Tap Heart Animation & Play/Pause
      const video = card.querySelector("video");
      let lastReelTap = 0;

      card.addEventListener("click", (e) => {
        if (e.target.closest(".reel-side-actions") || e.target.closest(".reel-follow-tag")) return;

        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastReelTap;

        if (tapLength < 300 && tapLength > 0) {
          // Double Tap: Like Reel
          if (!reel.isLiked) {
            window.db.toggleReelLike(reel.id);
            renderReels();
          }
        } else {
          // Single Tap: Play / Pause & Toggle Sound
          if (video.paused) {
            video.play();
          } else {
            video.pause();
          }
        }
        lastReelTap = currentTime;
      });

      // Sound Pill Click (Toggle Mute/Unmute)
      const soundPill = card.querySelector(".reel-audio-pill");
      soundPill?.addEventListener("click", (e) => {
        e.stopPropagation();
        video.muted = !video.muted;
        soundPill.innerHTML = video.muted 
          ? `<i class="ri-volume-mute-fill"></i> ${reel.audioTrack}` 
          : `<i class="ri-volume-up-fill"></i> ${reel.audioTrack}`;
      });

      // Follow Tag Toggle
      const followTag = card.querySelector(".reel-follow-tag");
      followTag?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (followTag.innerText === "Follow") {
          followTag.innerText = "Following";
          followTag.style.background = "rgba(255,255,255,0.2)";
        } else {
          followTag.innerText = "Follow";
          followTag.style.background = "transparent";
        }
      });

      reelsStream.appendChild(card);
    });
  }

  // --- REELS STUDIO EDITOR LOGIC ---
  function openReelsStudio() {
    reelsStudioModal.classList.add("open");
    studioVideoPlayer.play();
  }

  closeReelsStudioBtn?.addEventListener("click", () => {
    reelsStudioModal.classList.remove("open");
  });

  // Video File Upload (Local computer video file)
  studioVideoFileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      studioVideoPlayer.src = objectUrl;
      studioVideoPlayer.play();
    }
  });

  // Preset Video Selector
  presetVideoSelect?.addEventListener("change", (e) => {
    studioVideoPlayer.src = e.target.value;
    studioVideoPlayer.play();
  });

  // Real-time Text Overlay on Video
  studioTextInput?.addEventListener("input", (e) => {
    studioLiveTextOverlay.innerText = e.target.value || "";
  });

  // Text Color Picker
  document.querySelectorAll(".color-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      document.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      activeTextColor = dot.dataset.color;
      studioLiveTextOverlay.style.color = activeTextColor;
    });
  });

  // Video Filter Swatches
  filterSwatches?.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;

    // Apply CSS filter class to studio video player
    studioVideoPlayer.className = `filter-${activeFilter}`;
  });

  // Playback Speed Controller
  speedSelector?.addEventListener("click", (e) => {
    const chip = e.target.closest(".speed-chip");
    if (!chip) return;

    document.querySelectorAll(".speed-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeSpeed = parseFloat(chip.dataset.speed);
    studioVideoPlayer.playbackRate = activeSpeed;
  });

  // Publish Reel to DB
  publishReelBtn?.addEventListener("click", () => {
    const caption = studioReelCaption.value.trim() || "Check out my new Reel! 🔥 #Pulse";
    const videoUrl = studioVideoPlayer.src;
    const textOverlay = studioTextInput.value.trim();
    const audioTrack = studioAudioSelect.value;

    window.db.addReel({
      caption,
      videoUrl,
      filter: activeFilter,
      textOverlay,
      audioTrack
    });

    reelsStudioModal.classList.remove("open");
    studioReelCaption.value = "";
    switchView("reels");
    alert("🎉 Reel published successfully to Feed & Database!");
  });

  // =========================================================================
  // 5. DIRECT MESSAGING & VOICE/VIDEO CALLING
  // =========================================================================
  function renderChat() {
    const conversations = window.db.getConversations();
    chatConversationsList.innerHTML = "";

    conversations.forEach(conv => {
      const item = document.createElement("div");
      item.className = `chat-conv-item ${conv.id === activeConversationId ? 'active' : ''}`;
      item.innerHTML = `
        <div class="chat-avatar-wrap">
          <img src="${conv.user.avatar}" alt="${conv.user.fullName}" class="avatar avatar-sm">
          ${conv.user.isOnline ? '<span class="online-indicator"></span>' : ''}
        </div>
        <div class="chat-conv-meta">
          <h4>${conv.user.fullName} <span class="conv-time">${conv.lastMessageTime}</span></h4>
          <p>${conv.lastMessage}</p>
        </div>
      `;

      item.addEventListener("click", () => {
        activeConversationId = conv.id;
        renderChat();
      });

      chatConversationsList.appendChild(item);
    });

    // Render Active Thread
    const activeConv = window.db.getConversation(activeConversationId);
    if (!activeConv) return;

    chatHeaderAvatar.src = activeConv.user.avatar;
    chatHeaderName.innerText = activeConv.user.fullName;
    chatHeaderStatus.innerText = activeConv.user.isOnline ? "Active Now" : "Offline";
    callPeerName.innerText = activeConv.user.fullName;
    remoteAvatarImg.src = activeConv.user.avatar;

    chatMessagesContainer.innerHTML = "";
    (activeConv.messages || []).forEach(msg => {
      const bubble = document.createElement("div");
      const isMine = msg.senderId === window.db.getCurrentUser().id;
      bubble.className = `message-bubble ${isMine ? 'outgoing' : 'incoming'}`;
      bubble.innerHTML = `
        ${msg.text}
        <span class="message-time">${msg.timestamp}</span>
      `;
      chatMessagesContainer.appendChild(bubble);
    });

    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  }

  // Send Message logic with instant Bot Reply simulation
  const handleSendMessage = () => {
    const text = chatMessageInput.value.trim();
    if (!text) return;

    window.db.sendMessage(activeConversationId, text);
    chatMessageInput.value = "";
    renderChat();

    // Auto simulated reply from friend after 1.2s
    setTimeout(() => {
      const replies = [
        "Sounds amazing! Let's connect on a quick video call.",
        "Got it! That looks super clean and responsive.",
        "Totally agreed! The architecture is on point 🚀",
        "Awesome! I am testing the new features right now."
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      window.db.receiveMessage(activeConversationId, randomReply);
      renderChat();
    }, 1200);
  };

  sendChatMessageBtn?.addEventListener("click", handleSendMessage);
  chatMessageInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSendMessage();
  });

  // --- CALLING (VOICE & VIDEO) SYSTEM ---
  function startCall(isVideo = true) {
    callModalOverlay.classList.add("open");
    callDurationTimer.innerText = "Connecting...";
    callSeconds = 0;

    // Start Timer
    clearInterval(callTimerInterval);
    setTimeout(() => {
      callTimerInterval = setInterval(() => {
        callSeconds++;
        const mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
        const secs = String(callSeconds % 60).padStart(2, '0');
        callDurationTimer.innerText = `${mins}:${secs}`;
      }, 1000);
    }, 1500);

    // Request Webcam / Microphone via WebRTC standard getUserMedia
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: isVideo, audio: true })
        .then(stream => {
          localMediaStream = stream;
          localWebcamStream.srcObject = stream;
          cameraOffPlaceholder.style.display = "none";
        })
        .catch(err => {
          console.warn("Camera/Mic not available or permission denied, using interactive simulation fallback.", err);
          cameraOffPlaceholder.style.display = "flex";
        });
    }
  }

  function endCall() {
    clearInterval(callTimerInterval);
    callModalOverlay.classList.remove("open");
    if (localMediaStream) {
      localMediaStream.getTracks().forEach(track => track.stop());
      localMediaStream = null;
    }
  }

  startVoiceCallBtn?.addEventListener("click", () => startCall(false));
  startVideoCallBtn?.addEventListener("click", () => startCall(true));
  hangUpCallBtn?.addEventListener("click", endCall);
  minimizeCallBtn?.addEventListener("click", endCall);

  // Toggle Mic
  toggleMicBtn?.addEventListener("click", () => {
    isMicMuted = !isMicMuted;
    toggleMicBtn.classList.toggle("muted", isMicMuted);
    toggleMicBtn.querySelector("i").className = isMicMuted ? "ri-mic-off-fill" : "ri-mic-fill";
    if (localMediaStream) {
      localMediaStream.getAudioTracks().forEach(t => t.enabled = !isMicMuted);
    }
  });

  // Toggle Camera
  toggleCamBtn?.addEventListener("click", () => {
    isCamOff = !isCamOff;
    toggleCamBtn.classList.toggle("muted", isCamOff);
    toggleCamBtn.querySelector("i").className = isCamOff ? "ri-vidicon-off-fill" : "ri-vidicon-fill";
    cameraOffPlaceholder.style.display = isCamOff ? "flex" : "none";
    if (localMediaStream) {
      localMediaStream.getVideoTracks().forEach(t => t.enabled = !isCamOff);
    }
  });

  // =========================================================================
  // 6. THEME TOGGLING & SUGGESTIONS
  // =========================================================================
  const savedTheme = localStorage.getItem("pulse_theme") || "theme-light";
  document.body.className = savedTheme;
  updateThemeIcon(savedTheme);

  themeToggleBtn?.addEventListener("click", () => {
    const isDark = document.body.classList.contains("theme-dark");
    const nextTheme = isDark ? "theme-light" : "theme-dark";
    document.body.className = nextTheme;
    localStorage.setItem("pulse_theme", nextTheme);
    updateThemeIcon(nextTheme);
  });

  function updateThemeIcon(theme) {
    const icon = themeToggleBtn?.querySelector("i");
    if (!icon) return;
    icon.className = theme === "theme-dark" ? "ri-sun-line" : "ri-moon-line";
  }

  // Suggestions List
  const suggestedUsers = [
    { id: "su1", username: "code_ninja", name: "David Kim", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80" },
    { id: "su2", username: "ui_master", name: "Jessica Fox", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80" },
    { id: "su3", username: "cloud_arch", name: "Rahul Sharma", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80" }
  ];

  if (suggestionsList) {
    suggestionsList.innerHTML = "";
    suggestedUsers.forEach(user => {
      const div = document.createElement("div");
      div.className = "suggestion-item";
      div.innerHTML = `
        <div class="suggestion-user">
          <img src="${user.avatar}" alt="${user.name}" class="avatar avatar-sm">
          <div>
            <h4>${user.name}</h4>
            <p>@${user.username}</p>
          </div>
        </div>
        <button class="follow-btn">Follow</button>
      `;

      const btn = div.querySelector(".follow-btn");
      btn.addEventListener("click", () => {
        const isF = btn.classList.contains("following");
        btn.classList.toggle("following", !isF);
        btn.innerText = isF ? "Follow" : "Following";
      });

      suggestionsList.appendChild(div);
    });
  }

  // =========================================================================
  // 7. NOTIFICATIONS SYSTEM
  // =========================================================================
  const navNotifBtn = document.getElementById("navNotifBtn");
  const notifBadgeCount = document.getElementById("notifBadgeCount");
  const notifDropdownMenu = document.getElementById("notifDropdownMenu");
  const markAllNotifsReadBtn = document.getElementById("markAllNotifsReadBtn");
  const notifFilterTabs = document.getElementById("notifFilterTabs");
  const notifListContainer = document.getElementById("notifListContainer");
  const sideTabNotif = document.getElementById("sideTabNotif");

  let activeNotifFilter = "all";

  function renderNotifications(filter = activeNotifFilter) {
    if (!notifListContainer) return;
    activeNotifFilter = filter;
    const notifs = window.db.getNotifications();
    const unreadCount = window.db.getUnreadNotificationsCount();

    // Update badge count in navbar
    if (notifBadgeCount) {
      notifBadgeCount.innerText = unreadCount;
      notifBadgeCount.style.display = unreadCount > 0 ? "flex" : "none";
    }

    let filtered = notifs;
    if (filter === "unread") {
      filtered = notifs.filter(n => !n.isRead);
    } else if (filter === "interactions") {
      filtered = notifs.filter(n => n.type === "like" || n.type === "comment");
    }

    notifListContainer.innerHTML = "";
    if (filtered.length === 0) {
      notifListContainer.innerHTML = `
        <div style="padding: 28px; text-align: center; color: var(--text-muted); font-size: 13px;">
          <i class="ri-notification-off-line" style="font-size: 32px; display: block; margin-bottom: 6px; color: var(--brand-primary);"></i>
          No notifications in this filter
        </div>
      `;
      return;
    }

    filtered.forEach(notif => {
      const item = document.createElement("div");
      item.className = `notif-item ${notif.isRead ? '' : 'unread'}`;

      let iconClass = "ri-heart-fill";
      if (notif.type === "comment") iconClass = "ri-chat-3-fill";
      else if (notif.type === "follow") iconClass = "ri-user-add-fill";
      else if (notif.type === "reel") iconClass = "ri-movie-2-fill";
      else if (notif.type === "call") iconClass = "ri-phone-missed-fill";

      item.innerHTML = `
        <div class="notif-avatar-wrap">
          <img src="${notif.user.avatar}" alt="${notif.user.fullName}" class="avatar avatar-sm">
          <span class="notif-type-icon ${notif.type}"><i class="${iconClass}"></i></span>
        </div>
        <div class="notif-content">
          <p><b>${notif.user.fullName}</b> ${notif.text}</p>
          <span class="notif-time">${notif.timeAgo}</span>
        </div>
        ${notif.previewMedia ? `<img src="${notif.previewMedia}" class="notif-preview-thumb" alt="Post Preview">` : ''}
        ${notif.hasFollowBack ? `
          <button class="notif-follow-btn ${notif.isFollowing ? 'following' : ''}" data-id="${notif.id}">
            ${notif.isFollowing ? 'Following' : 'Follow Back'}
          </button>
        ` : ''}
        ${!notif.isRead ? '<span class="notif-unread-dot"></span>' : ''}
      `;

      // Click to mark read
      item.addEventListener("click", (e) => {
        if (e.target.closest(".notif-follow-btn")) return;
        window.db.markNotificationAsRead(notif.id);
        renderNotifications(activeNotifFilter);
      });

      // Follow back toggle
      const followBtn = item.querySelector(".notif-follow-btn");
      followBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        window.db.toggleFollowBack(notif.id);
        renderNotifications(activeNotifFilter);
      });

      notifListContainer.appendChild(item);
    });
  }

  // Toggle Notification Dropdown
  navNotifBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    notifDropdownMenu.classList.toggle("show");
    createMenuDropdown?.classList.remove("show");
    renderNotifications();
  });

  sideTabNotif?.addEventListener("click", (e) => {
    e.stopPropagation();
    notifDropdownMenu.classList.toggle("show");
    renderNotifications();
  });

  // Close notifications dropdown on click outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".notif-dropdown-wrap") && !e.target.closest("#sideTabNotif")) {
      notifDropdownMenu?.classList.remove("show");
    }
  });

  // Mark all as read
  markAllNotifsReadBtn?.addEventListener("click", () => {
    window.db.markAllNotificationsAsRead();
    renderNotifications();
  });

  // Notification Filter Tabs
  notifFilterTabs?.addEventListener("click", (e) => {
    const tab = e.target.closest(".notif-tab");
    if (!tab) return;
    document.querySelectorAll(".notif-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderNotifications(tab.dataset.filter);
  });

  // --- INITIAL LOAD ---
  renderStories();
  renderFeed();
  renderNotifications();
});
