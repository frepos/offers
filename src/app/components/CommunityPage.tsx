import { MessageSquare, ThumbsUp, Users, Pin } from "lucide-react";

const posts = [
  {
    id: 1,
    author: "نگین میرزایی",
    initials: "TB",
    time: "2h ago",
    content:
      "امروز لپتاپ دل خود را تحویل گرفتم. روند ساده ای بود. اما حتمن کارت خدمات خود را در مغازه همراه داشته باشید",
    likes: 14,
    replies: 3,
    pinned: true,
    tag: "Tip",
  },
  {
    id: 2,
    author: "علی دارابی",
    initials: "LP",
    time: "5h ago",
    content:
      "سلام. ببیخشد گارانتی هم دارند؟ یا گارانتی دارها بدون تخفیف هستند",
    likes: 4,
    replies: 7,
    pinned: false,
    tag: "Question",
  },
  {
    id: 3,
    author: "پشتیبانی سایت",
    initials: "AD",
    time: "1d ago",
    content:
      "📣 سلام - بله دستگاه‌های فروشگاه سامسونگ چهارسو همگی گارانتی دارند. اما تا قبل از تاریخ پایان آفر. موفق باشید",
    likes: 38,
    replies: 11,
    pinned: false,
    tag: "Announcement",
    isAdmin: true,
  },
  {
    id: 4,
    author: "ساسان پایدار",
    initials: "SH",
    time: "2d ago",
    content:
      "سلام. کسی کامپیوتر اچ پی آفر رو خریده؟ می خواستم بدونم رنگهای مختلف هم داره؟ ممنون",
    likes: 21,
    replies: 5,
    pinned: false,
    tag: "Review",
  },
];

const tagColors: Record<string, string> = {
  Tip: "bg-blue-100 text-blue-700",
  Question: "bg-purple-100 text-purple-700",
  Announcement: "bg-amber-100 text-amber-700",
  Review: "bg-green-100 text-green-700",
};

export function CommunityPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: "DM Mono, monospace" }}>
            MEMBER COMMUNITY
          </p>
          <h1 style={{ fontFamily: "Lora, serif", fontWeight: 600, fontSize: 26 }}>بررسی‌ها و دیدگــاه‌ها</h1>
          <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
            نقطه نظرهای خود را بیان کنید، و از اطلاعات سایرین باخبــر شوید
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users size={14} />
          <span style={{ fontFamily: "Inter, sans-serif" }}>1,240 members</span>
        </div>
      </div>

      {/* New post */}
      <div className="bg-card border border-border rounded-xl p-4">
        <textarea
          rows={3}
          placeholder="Share a tip or ask a question about member benefits…"
          className="w-full bg-transparent text-sm resize-none focus:outline-none text-foreground placeholder:text-muted-foreground"
          style={{ fontFamily: "Inter, sans-serif" }}
        />
        <div className="flex items-center justify-between pt-3 border-t border-border mt-2">
          <span className="text-xs text-muted-foreground" style={{ fontFamily: "DM Mono, monospace" }}>
            POSTING AS MARIA J.
          </span>
          <button
            className="px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
          >
            Post
          </button>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className={`bg-card border rounded-xl p-5 ${post.pinned ? "border-primary/30" : "border-border"}`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                  post.isAdmin ? "bg-primary" : "bg-secondary"
                }`}
              >
                <span
                  style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: 11,
                    color: post.isAdmin ? "#f5f3ef" : "#1b2d4f",
                  }}
                >
                  {post.initials}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
                    {post.author}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${tagColors[post.tag] || "bg-muted text-muted-foreground"}`}
                    style={{ fontFamily: "DM Mono, monospace" }}
                  >
                    {post.tag}
                  </span>
                  {post.pinned && (
                    <span className="flex items-center gap-1 text-xs text-primary" style={{ fontFamily: "DM Mono, monospace" }}>
                      <Pin size={10} />
                      PINNED
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground ml-auto" style={{ fontFamily: "Inter, sans-serif" }}>
                    {post.time}
                  </span>
                </div>
                <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  {post.content}
                </p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <button className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                    <ThumbsUp size={13} />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                    <MessageSquare size={13} />
                    {post.replies} replies
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
