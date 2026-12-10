/**
 * Generated from docs/screens.json by scripts/check-routes.mjs — do not edit by hand.
 * One entry per design file. Route = '/' + name (routes are named after the design files).
 */
export type ScreenKind = 'iphone' | 'spec' | 'staff-web' | 'iphone-duo' | 'tv-4k';
export interface ScreenMeta {
  name: string;
  title: string;
  kind: ScreenKind;
  goesTo: string[];
}
export const SCREENS: ScreenMeta[] = [
  {
    "name": "MotionSystem",
    "title": "Motion system · springs, safe areas, tab bar",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "AngleMark",
    "title": "Multi-angle mark · the angle ring",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "LogoDirections",
    "title": "Logo · Three directions",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "Main",
    "title": "Feed 1 · Pose (full screen)",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Bag",
      "Capture",
      "Comments",
      "Designer",
      "Highlights",
      "LiveNow",
      "Look",
      "NewMessage",
      "Product",
      "Profile",
      "Runway",
      "Search"
    ]
  },
  {
    "name": "StaffOverview",
    "title": "Staff · Overview",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "Look",
    "title": "Feed 2 · Photos",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Capture",
      "Comments",
      "CompleteLook",
      "Highlights",
      "LookOptions",
      "Main",
      "NewMessage",
      "Product",
      "Profile",
      "Runway"
    ]
  },
  {
    "name": "Angles",
    "title": "Feed 3 · Angles clip",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "Comments",
      "Highlights",
      "Look",
      "LookOptions",
      "Main",
      "Profile",
      "Runway"
    ]
  },
  {
    "name": "CoachRules",
    "title": "Coach marks · rules",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "Runway",
    "title": "Runway clips",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "Comments",
      "Designer",
      "Highlights",
      "Main",
      "NewMessage",
      "Product",
      "Profile"
    ]
  },
  {
    "name": "StaffReports",
    "title": "Staff · Reports queue",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "Highlights",
    "title": "Editorial highlights & model reels",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "Comments",
      "Designer",
      "FeedAd",
      "Main",
      "NewMessage",
      "Profile",
      "Runway"
    ]
  },
  {
    "name": "CommissionRules",
    "title": "Spec · creator commission rules",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "StaffAppeals",
    "title": "Staff · Appeals",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "StaffSellers",
    "title": "Staff · Seller verification",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "StaffLegal",
    "title": "Staff · Legal (INFORM, takedowns, requests, disclosure)",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "LogoPrimary",
    "title": "Logo · A Play-P, primary system",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "StaffOrders",
    "title": "Staff · Orders & refunds",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "StaffPerson",
    "title": "Staff · People (account lookup)",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffReports",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "StaffEditorial",
    "title": "Staff · Editorial & drops",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTax",
      "StaffTeam"
    ]
  },
  {
    "name": "StaffTeam",
    "title": "Staff · Team, roles & audit log",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTax"
    ]
  },
  {
    "name": "StaffTax",
    "title": "Staff · Creator tax (W-9, W-8BEN, 1099s)",
    "kind": "staff-web",
    "goesTo": [
      "SecOverview",
      "SecSensitive",
      "StaffAppeals",
      "StaffEditorial",
      "StaffLegal",
      "StaffOrders",
      "StaffOverview",
      "StaffPerson",
      "StaffReports",
      "StaffSellers",
      "StaffTeam"
    ]
  },
  {
    "name": "Capture",
    "title": "Create 1 · The shoot · auto-angle capture",
    "kind": "iphone",
    "goesTo": [
      "AngleProof",
      "Clips",
      "Main"
    ]
  },
  {
    "name": "Clips",
    "title": "Create 2 · Contact sheet",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "VideoEdit"
    ]
  },
  {
    "name": "Tag",
    "title": "Create 3 · The pieces",
    "kind": "iphone",
    "goesTo": [
      "FitTags",
      "VideoEdit"
    ]
  },
  {
    "name": "VideoEdit",
    "title": "Create 2b · Edit video · overlays (Outfit of the week, GRWM), text, trim, captions",
    "kind": "iphone",
    "goesTo": [
      "AddSound",
      "Clips",
      "Tag"
    ]
  },
  {
    "name": "AppStates",
    "title": "App states · loading, empty, error, no results",
    "kind": "spec",
    "goesTo": [
      "AlertSettings",
      "Capture",
      "Help",
      "Main",
      "Search"
    ]
  },
  {
    "name": "LogoIcon",
    "title": "Logo · App icon & favicon",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "Profile",
    "title": "Profile · My lookbook",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Capture",
      "CreatorEarnings",
      "EditProfile",
      "Followers",
      "Highlights",
      "Inbox",
      "Main",
      "NewMessage",
      "Notifications",
      "Runway",
      "Settings"
    ]
  },
  {
    "name": "Designer",
    "title": "Designer profile",
    "kind": "iphone",
    "goesTo": [
      "Chat",
      "LiveNow",
      "Main",
      "NewMessage",
      "Product",
      "Report",
      "Storefront",
      "Unfollow"
    ]
  },
  {
    "name": "Search",
    "title": "Search & discover",
    "kind": "iphone",
    "goesTo": [
      "BuiltLikeMe",
      "Capture",
      "Designer",
      "Highlights",
      "Main",
      "Occasion",
      "Product",
      "Profile",
      "Runway"
    ]
  },
  {
    "name": "Notifications",
    "title": "Activity",
    "kind": "iphone",
    "goesTo": [
      "AccountStatus",
      "Capture",
      "Comments",
      "CreatorEarnings",
      "Designer",
      "DropLive",
      "Drops",
      "FollowRequests",
      "Highlights",
      "Main",
      "Profile",
      "Runway",
      "TrackPackage",
      "WelcomeOffer"
    ]
  },
  {
    "name": "Comments",
    "title": "Comments",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Block",
      "Designer",
      "Main",
      "PersonProfile",
      "Profile",
      "Report"
    ]
  },
  {
    "name": "PersonProfile",
    "title": "Another person’s profile · follow, message, share, mute, restrict, report, block",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Block",
      "Capture",
      "Chat",
      "Followers",
      "Highlights",
      "Main",
      "NewMessage",
      "Profile",
      "Report",
      "Runway"
    ]
  },
  {
    "name": "ComplianceMatrix",
    "title": "Spec · US compliance matrix",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "ContactDirectory",
    "title": "Spec · POSECLIP contact directory",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "RegionRules",
    "title": "Spec · Region rules (US, Canada, UK, EU)",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "LogoClip",
    "title": "Logo · New clip & angle icons",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "SecOverview",
    "title": "Security · Overview",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecFraud",
      "SecIncidents",
      "SecMonitor",
      "SecPrivacy",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "SecAlerts",
    "title": "Security · Threat alerts",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecFraud",
      "SecIncidents",
      "SecMonitor",
      "SecOverview",
      "SecPrivacy",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "SecIncidents",
    "title": "Security · Incidents",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecFraud",
      "SecMonitor",
      "SecOverview",
      "SecPrivacy",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "SecVulns",
    "title": "Security · Vulnerabilities",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecFraud",
      "SecIncidents",
      "SecMonitor",
      "SecOverview",
      "SecPrivacy",
      "SecSensitive",
      "StaffOverview"
    ]
  },
  {
    "name": "Product",
    "title": "Shop 1 · Piece, ratings & reviews",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "BuiltLikeMe",
      "Chat",
      "Compare",
      "Designer",
      "FitTwins",
      "FitVerified",
      "Look",
      "Main",
      "NewMessage",
      "Report",
      "ReviewVideo",
      "SizeGuide"
    ]
  },
  {
    "name": "Bag",
    "title": "Shop 2 · Bag",
    "kind": "iphone",
    "goesTo": [
      "Checkout",
      "Product"
    ]
  },
  {
    "name": "Confirmed",
    "title": "Shop 3 · Order confirmed",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "Main",
      "Orders"
    ]
  },
  {
    "name": "ReviewVideo",
    "title": "Shop 4 · Video review",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "NewMessage",
      "Product"
    ]
  },
  {
    "name": "SizeGuide",
    "title": "Shop · Size guide",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Product"
    ]
  },
  {
    "name": "CompleteLook",
    "title": "Shop 1b · Complete the look · every piece in your size, one tap",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "Look"
    ]
  },
  {
    "name": "LogoClipSystem",
    "title": "Logo · Clip-P system",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "SecAccess",
    "title": "Security · Access & secrets",
    "kind": "staff-web",
    "goesTo": [
      "SecAlerts",
      "SecFraud",
      "SecIncidents",
      "SecMonitor",
      "SecOverview",
      "SecPrivacy",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "SecFraud",
    "title": "Security · Payment fraud",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecIncidents",
      "SecMonitor",
      "SecOverview",
      "SecPrivacy",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "SecPrivacy",
    "title": "Security · Privacy requests",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecFraud",
      "SecIncidents",
      "SecMonitor",
      "SecOverview",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "SecSensitive",
    "title": "Security · Sensitive data access",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecFraud",
      "SecIncidents",
      "SecMonitor",
      "SecOverview",
      "SecPrivacy",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "LogoAngleClip",
    "title": "Logo · FINAL — Angle-Clip",
    "kind": "spec",
    "goesTo": []
  },
  {
    "name": "Welcome",
    "title": "Start 1 · Welcome",
    "kind": "iphone",
    "goesTo": [
      "Login",
      "Main",
      "SignUp"
    ]
  },
  {
    "name": "SignUp",
    "title": "Start 2 · Create account",
    "kind": "iphone",
    "goesTo": [
      "Interests",
      "ParentConsent",
      "PrivacyChoices",
      "ProVerify",
      "Terms",
      "Welcome"
    ]
  },
  {
    "name": "Interests",
    "title": "Start 3 · Build your book",
    "kind": "iphone",
    "goesTo": [
      "Permissions",
      "SignUp"
    ]
  },
  {
    "name": "Splash",
    "title": "Start 0 · Splash",
    "kind": "iphone",
    "goesTo": [
      "Welcome"
    ]
  },
  {
    "name": "PrivacyChoices",
    "title": "Onboarding · Privacy choices (Canada, UK, EU)",
    "kind": "iphone",
    "goesTo": [
      "Interests",
      "PrivacyPolicy",
      "Settings"
    ]
  },
  {
    "name": "ParentConsent",
    "title": "Start 2b · Ask a parent (16–17)",
    "kind": "iphone",
    "goesTo": [
      "ConsentAppeal",
      "ParentApprove",
      "SignUp"
    ]
  },
  {
    "name": "ParentApprove",
    "title": "Parent · approve account",
    "kind": "iphone",
    "goesTo": [
      "ParentConsent",
      "ParentTools",
      "PrivacyPolicy",
      "Terms"
    ]
  },
  {
    "name": "ParentTools",
    "title": "Parent · Parent tools",
    "kind": "iphone",
    "goesTo": [
      "ParentApprove"
    ]
  },
  {
    "name": "ConsentAppeal",
    "title": "Account blocked · appeal with documents",
    "kind": "iphone",
    "goesTo": [
      "Help",
      "Welcome"
    ]
  },
  {
    "name": "ProVerify",
    "title": "Start 2c · Verify pro account · creator, designer, brand, manufacturer, business",
    "kind": "iphone",
    "goesTo": [
      "Interests",
      "PrivacyChoices",
      "SignUp"
    ]
  },
  {
    "name": "SecMonitor",
    "title": "Security · Account monitoring",
    "kind": "staff-web",
    "goesTo": [
      "SecAccess",
      "SecAlerts",
      "SecFraud",
      "SecIncidents",
      "SecOverview",
      "SecPrivacy",
      "SecSensitive",
      "SecVulns",
      "StaffOverview"
    ]
  },
  {
    "name": "Inbox",
    "title": "Inbox",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "Chat",
      "Highlights",
      "Main",
      "NewMessage",
      "Profile",
      "Runway"
    ]
  },
  {
    "name": "Chat",
    "title": "Message thread",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "ChatOptions",
      "Designer",
      "Inbox",
      "Main"
    ]
  },
  {
    "name": "Unfollow",
    "title": "Unfollow",
    "kind": "iphone",
    "goesTo": [
      "Designer"
    ]
  },
  {
    "name": "Block",
    "title": "Block",
    "kind": "iphone",
    "goesTo": [
      "Designer",
      "Main"
    ]
  },
  {
    "name": "NewMessage",
    "title": "Inbox · new message, pick who",
    "kind": "iphone",
    "goesTo": [
      "Chat",
      "Inbox"
    ]
  },
  {
    "name": "ChatOptions",
    "title": "Message thread · options",
    "kind": "iphone",
    "goesTo": [
      "BlockedAccounts",
      "Chat",
      "Designer",
      "Inbox",
      "Report"
    ]
  },
  {
    "name": "Sellers",
    "title": "Seller hub",
    "kind": "iphone",
    "goesTo": [
      "AddPiece",
      "BrandCollabs",
      "CreatorCommission",
      "DemandStudio",
      "FitCasting",
      "FitLab",
      "FitPassport",
      "FitReport",
      "GoLive",
      "Help",
      "Inbox",
      "IndieLabels",
      "LiveSummary",
      "Payouts",
      "Placements",
      "ProAnalytics",
      "ProFeatureDrop",
      "ProInsights",
      "ProPlans",
      "ProPromote",
      "ProSizeRun",
      "ProStorefront",
      "Product",
      "SellerFulfill",
      "SellerVerify",
      "ShopifyImport",
      "SponsorPose",
      "Storefront"
    ]
  },
  {
    "name": "Verified",
    "title": "Get verified",
    "kind": "iphone",
    "goesTo": [
      "Help"
    ]
  },
  {
    "name": "Storefront",
    "title": "Seller storefront · magazine slideshow",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "Chat",
      "Designer",
      "Main",
      "NewMessage",
      "Notifications",
      "Product"
    ]
  },
  {
    "name": "SellerVerify",
    "title": "Seller · confirm business details (INFORM Act)",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "Help",
    "title": "Help center",
    "kind": "iphone",
    "goesTo": [
      "AccountStatus",
      "BlockedAccounts",
      "CoachCapture",
      "CoachFeed",
      "CoachSeller",
      "CommunityGuidelines",
      "Contact",
      "FAQ",
      "Inbox",
      "Offline",
      "PrivacyPolicy",
      "Sellers",
      "Settings",
      "TakeItDown",
      "Terms",
      "Verified"
    ]
  },
  {
    "name": "FAQ",
    "title": "FAQ",
    "kind": "iphone",
    "goesTo": [
      "Contact",
      "Help"
    ]
  },
  {
    "name": "Contact",
    "title": "Contact us",
    "kind": "iphone",
    "goesTo": [
      "Block",
      "FAQ",
      "Help"
    ]
  },
  {
    "name": "Terms",
    "title": "Terms & conditions",
    "kind": "iphone",
    "goesTo": [
      "CommunityGuidelines",
      "Help",
      "Interests",
      "PrivacyPolicy"
    ]
  },
  {
    "name": "Login",
    "title": "Start 4 · Log in",
    "kind": "iphone",
    "goesTo": [
      "AppLock",
      "Main",
      "SignUp",
      "Welcome"
    ]
  },
  {
    "name": "Permissions",
    "title": "Start 5 · Camera & alerts",
    "kind": "iphone",
    "goesTo": [
      "Waitlist"
    ]
  },
  {
    "name": "Settings",
    "title": "Settings",
    "kind": "iphone",
    "goesTo": [
      "AccountStatus",
      "AlertSettings",
      "BlockedAccounts",
      "CommunityGuidelines",
      "CreatorEarnings",
      "DataExport",
      "DeleteAccount",
      "EditProfile",
      "FitPassport",
      "FitProfile",
      "FollowRequests",
      "Help",
      "Insider",
      "MessagePrivacy",
      "Orders",
      "Payouts",
      "PrivacyChoices",
      "PrivacyPolicy",
      "ProBilling",
      "Profile",
      "Report",
      "SecuritySettings",
      "SellerSetup",
      "Sellers",
      "TaxInfo",
      "Terms",
      "Wallet",
      "Welcome"
    ]
  },
  {
    "name": "EditProfile",
    "title": "Edit profile",
    "kind": "iphone",
    "goesTo": [
      "Profile"
    ]
  },
  {
    "name": "Followers",
    "title": "Followers & following",
    "kind": "iphone",
    "goesTo": [
      "Designer",
      "FollowRequests",
      "PersonProfile",
      "Profile"
    ]
  },
  {
    "name": "Report",
    "title": "Report a look",
    "kind": "iphone",
    "goesTo": [
      "Block",
      "Look",
      "Main",
      "TakeItDown"
    ]
  },
  {
    "name": "DeleteAccount",
    "title": "Delete account",
    "kind": "iphone",
    "goesTo": [
      "Settings",
      "Welcome"
    ]
  },
  {
    "name": "DataExport",
    "title": "Settings · download your data",
    "kind": "iphone",
    "goesTo": [
      "DeleteAccount",
      "PrivacyPolicy",
      "Settings"
    ]
  },
  {
    "name": "TakeItDown",
    "title": "Safety · Take It Down removal request (48 h)",
    "kind": "iphone",
    "goesTo": [
      "Help"
    ]
  },
  {
    "name": "MessagePrivacy",
    "title": "Settings · who can message you",
    "kind": "iphone",
    "goesTo": [
      "BlockedAccounts",
      "MessagePrivacyTeen",
      "Settings"
    ]
  },
  {
    "name": "MessagePrivacyTeen",
    "title": "Settings · who can message you (under 18, locked)",
    "kind": "iphone",
    "goesTo": [
      "BlockedAccounts",
      "Settings"
    ]
  },
  {
    "name": "Waitlist",
    "title": "Waitlist · maximum capacity, 4 invites when open",
    "kind": "iphone",
    "goesTo": [
      "AccessEmail",
      "CoachFeed",
      "Welcome"
    ]
  },
  {
    "name": "AccessEmail",
    "title": "Waitlist · Spot open · email with code",
    "kind": "iphone",
    "goesTo": [
      "AccessCode",
      "Waitlist"
    ]
  },
  {
    "name": "AccessCode",
    "title": "Waitlist · Enter access or referral code",
    "kind": "iphone",
    "goesTo": [
      "AccessEmail",
      "Help",
      "SetPassword",
      "SignUp"
    ]
  },
  {
    "name": "SetPassword",
    "title": "Waitlist · New password · username kept",
    "kind": "iphone",
    "goesTo": [
      "AccessCode",
      "EditProfile",
      "Invites"
    ]
  },
  {
    "name": "Invites",
    "title": "Waitlist · In · 4 invites with their own codes",
    "kind": "iphone",
    "goesTo": [
      "CoachFeed",
      "Welcome"
    ]
  },
  {
    "name": "Checkout",
    "title": "Shop 2b · Checkout",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "Confirmed",
      "ParentApproval",
      "PaymentDeclined",
      "Wallet"
    ]
  },
  {
    "name": "Orders",
    "title": "Orders & tracking",
    "kind": "iphone",
    "goesTo": [
      "CancelOrder",
      "Chat",
      "Help",
      "Resell",
      "ReturnRequest",
      "ReviewVideo",
      "Settings",
      "TrackPackage",
      "Withdraw"
    ]
  },
  {
    "name": "SellerSetup",
    "title": "Sell on POSECLIP · setup",
    "kind": "iphone",
    "goesTo": [
      "AddPiece",
      "AdultOnly",
      "CoachSeller",
      "CreatorCommission",
      "ProPlans",
      "Settings",
      "ShopifyImport",
      "Verified"
    ]
  },
  {
    "name": "AddPiece",
    "title": "Add a piece",
    "kind": "iphone",
    "goesTo": [
      "CreatorCommission",
      "SellerSetup",
      "Storefront"
    ]
  },
  {
    "name": "Drops",
    "title": "Drops calendar",
    "kind": "iphone",
    "goesTo": [
      "AlertSettings",
      "Designer",
      "DropLive",
      "LiveNow",
      "MadeToDemand",
      "NewMessage",
      "Notifications",
      "Product",
      "Runway",
      "RunwayWeek",
      "Storefront"
    ]
  },
  {
    "name": "Posting",
    "title": "Create 4 · Posting",
    "kind": "iphone",
    "goesTo": [
      "AddSound",
      "Angles",
      "NewMessage"
    ]
  },
  {
    "name": "Offline",
    "title": "Offline",
    "kind": "iphone",
    "goesTo": [
      "Main",
      "Profile"
    ]
  },
  {
    "name": "PaymentDeclined",
    "title": "Shop · card declined at checkout",
    "kind": "iphone",
    "goesTo": [
      "Checkout",
      "Confirmed",
      "WalletAddCard"
    ]
  },
  {
    "name": "CancelOrder",
    "title": "Orders · cancel before it ships",
    "kind": "iphone",
    "goesTo": [
      "Orders"
    ]
  },
  {
    "name": "ParentApproval",
    "title": "Shop 2c · Parent approval · under-18 orders",
    "kind": "iphone",
    "goesTo": [
      "Bag",
      "Checkout",
      "Confirmed",
      "Main"
    ]
  },
  {
    "name": "AdultOnly",
    "title": "Sell on POSECLIP · Selling is 18+ · what under-18s see",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "SellerSetup"
    ]
  },
  {
    "name": "Withdraw",
    "title": "Orders · Withdraw from contract (EU, UK)",
    "kind": "iphone",
    "goesTo": [
      "Orders"
    ]
  },
  {
    "name": "TrackPackage",
    "title": "Track package",
    "kind": "iphone",
    "goesTo": [
      "Chat",
      "Orders"
    ]
  },
  {
    "name": "LockScreen",
    "title": "Alerts on the lock screen",
    "kind": "iphone",
    "goesTo": [
      "DropLive",
      "Drops",
      "Product",
      "Runway",
      "TrackPackage"
    ]
  },
  {
    "name": "DropLive",
    "title": "Drop is live",
    "kind": "iphone",
    "goesTo": [
      "Drops",
      "Product",
      "Storefront"
    ]
  },
  {
    "name": "AlertSettings",
    "title": "Notification settings",
    "kind": "iphone",
    "goesTo": [
      "LockScreen",
      "Settings"
    ]
  },
  {
    "name": "CommunityGuidelines",
    "title": "Community guidelines",
    "kind": "iphone",
    "goesTo": [
      "AccountStatus",
      "Help",
      "Report"
    ]
  },
  {
    "name": "PrivacyPolicy",
    "title": "Privacy policy",
    "kind": "iphone",
    "goesTo": [
      "DataExport",
      "DeleteAccount",
      "Settings"
    ]
  },
  {
    "name": "AccountStatus",
    "title": "Account status",
    "kind": "iphone",
    "goesTo": [
      "Appeal",
      "CommunityGuidelines",
      "Settings"
    ]
  },
  {
    "name": "Appeal",
    "title": "Appeal a decision",
    "kind": "iphone",
    "goesTo": [
      "AccountStatus"
    ]
  },
  {
    "name": "BlockedAccounts",
    "title": "Blocked & muted",
    "kind": "iphone",
    "goesTo": [
      "Settings"
    ]
  },
  {
    "name": "FollowRequests",
    "title": "Follow requests & suggestions",
    "kind": "iphone",
    "goesTo": [
      "Followers",
      "PersonProfile"
    ]
  },
  {
    "name": "LookOptions",
    "title": "Look options (•••)",
    "kind": "iphone",
    "goesTo": [
      "Block",
      "BlockedAccounts",
      "Look",
      "Main",
      "Profile",
      "Report",
      "Tag"
    ]
  },
  {
    "name": "ReturnRequest",
    "title": "Start a return",
    "kind": "iphone",
    "goesTo": [
      "Orders"
    ]
  },
  {
    "name": "SellerFulfill",
    "title": "Seller · ship an order",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "CoachFeed",
    "title": "Coach marks · feed tour",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "Capture",
      "CoachCapture",
      "Comments",
      "Designer",
      "Highlights",
      "Look",
      "Main",
      "Product",
      "Profile",
      "Runway",
      "Search"
    ]
  },
  {
    "name": "CoachCapture",
    "title": "Coach marks · camera tour",
    "kind": "iphone",
    "goesTo": [
      "Capture",
      "Main"
    ]
  },
  {
    "name": "CoachSeller",
    "title": "Coach marks · seller tour",
    "kind": "iphone",
    "goesTo": [
      "AddPiece",
      "Help",
      "Inbox",
      "Payouts",
      "Product",
      "SellerFulfill",
      "Sellers",
      "Storefront"
    ]
  },
  {
    "name": "SecuritySettings",
    "title": "Sign-in & security",
    "kind": "iphone",
    "goesTo": [
      "AppLock",
      "PasscodeSetup",
      "PasskeySetup",
      "Settings",
      "TwoStep"
    ]
  },
  {
    "name": "PasskeySetup",
    "title": "Passkey setup · Face ID",
    "kind": "iphone",
    "goesTo": [
      "SecuritySettings"
    ]
  },
  {
    "name": "PasscodeSetup",
    "title": "App passcode setup",
    "kind": "iphone",
    "goesTo": [
      "SecuritySettings"
    ]
  },
  {
    "name": "AppLock",
    "title": "Locked · Face ID or passcode",
    "kind": "iphone",
    "goesTo": [
      "Login",
      "Main"
    ]
  },
  {
    "name": "TwoStep",
    "title": "Two-step verification",
    "kind": "iphone",
    "goesTo": [
      "SecuritySettings"
    ]
  },
  {
    "name": "CreatorEarnings",
    "title": "Creator credit",
    "kind": "iphone",
    "goesTo": [
      "AdultOnly",
      "Angles",
      "CashOut",
      "Collabs",
      "CreatorPayTerms",
      "FitScore",
      "Main",
      "PayoutTimeline",
      "Profile",
      "TaxInfo",
      "Wallet"
    ]
  },
  {
    "name": "Wallet",
    "title": "Wallet · payment & addresses",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings",
      "Settings",
      "WalletAddAddress",
      "WalletAddCard"
    ]
  },
  {
    "name": "Payouts",
    "title": "Seller payouts",
    "kind": "iphone",
    "goesTo": [
      "CreatorCommission",
      "PayoutBank",
      "Sellers"
    ]
  },
  {
    "name": "PayoutBank",
    "title": "Money · change bank account (Stripe)",
    "kind": "iphone",
    "goesTo": [
      "Payouts"
    ]
  },
  {
    "name": "WalletAddCard",
    "title": "Money · add a card",
    "kind": "iphone",
    "goesTo": [
      "Wallet"
    ]
  },
  {
    "name": "WalletAddAddress",
    "title": "Money · add an address",
    "kind": "iphone",
    "goesTo": [
      "Wallet"
    ]
  },
  {
    "name": "CashOut",
    "title": "Money · creator cash-out ($100 min, W-9 first)",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings",
      "CreatorPayTerms",
      "TaxInfo"
    ]
  },
  {
    "name": "TaxInfo",
    "title": "Tax · creator tax information",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings",
      "TaxW8BEN",
      "TaxW9"
    ]
  },
  {
    "name": "TaxW9",
    "title": "Tax · Form W-9 (US)",
    "kind": "iphone",
    "goesTo": [
      "CashOut",
      "TaxInfo"
    ]
  },
  {
    "name": "TaxW8BEN",
    "title": "Tax · Form W-8BEN (outside US)",
    "kind": "iphone",
    "goesTo": [
      "CashOut",
      "TaxInfo"
    ]
  },
  {
    "name": "ProInsights",
    "title": "Pro · free numbers + upsell",
    "kind": "iphone",
    "goesTo": [
      "ProPlans",
      "Sellers"
    ]
  },
  {
    "name": "ProPlans",
    "title": "Pro · plans: Free vs Pro · $29/mo",
    "kind": "iphone",
    "goesTo": [
      "ProCheckout",
      "ProFounding",
      "Sellers"
    ]
  },
  {
    "name": "ProCheckout",
    "title": "Pro · checkout with free trial",
    "kind": "iphone",
    "goesTo": [
      "ProAnalytics",
      "ProBilling",
      "ProFeatureDrop",
      "ProPlans",
      "ProPromote",
      "ProStorefront",
      "Sellers"
    ]
  },
  {
    "name": "CreatorCommission",
    "title": "Seller Hub fee · 20% + card fee; creator 10% when their look sold it, else POSECLIP keeps 20%",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "ProBilling",
    "title": "Pro · plan & billing, pause before cancel",
    "kind": "iphone",
    "goesTo": [
      "ProPaymentFailed",
      "ProPlans",
      "Settings",
      "Wallet"
    ]
  },
  {
    "name": "ProFounding",
    "title": "Pro · founding brand offer",
    "kind": "iphone",
    "goesTo": [
      "ProAnalytics",
      "ProPlans"
    ]
  },
  {
    "name": "ProAnalytics",
    "title": "Pro · which looks and angles sell",
    "kind": "iphone",
    "goesTo": [
      "Angles",
      "ProPlans",
      "Sellers"
    ]
  },
  {
    "name": "ProStorefront",
    "title": "Pro · magazine storefront (gated)",
    "kind": "iphone",
    "goesTo": [
      "ProPlans",
      "Sellers",
      "Storefront"
    ]
  },
  {
    "name": "ProFeatureDrop",
    "title": "Pro · featured drop (gated)",
    "kind": "iphone",
    "goesTo": [
      "ProPlans",
      "Sellers"
    ]
  },
  {
    "name": "ProPromote",
    "title": "Pro · promoted looks (gated)",
    "kind": "iphone",
    "goesTo": [
      "ProPlans",
      "Sellers"
    ]
  },
  {
    "name": "ProSizeRun",
    "title": "Pro · Size-Run demand by size (Seller Hub Pro, $29/mo)",
    "kind": "iphone",
    "goesTo": [
      "MadeToDemand",
      "Sellers"
    ]
  },
  {
    "name": "Insider",
    "title": "Later · shopper Insider tier",
    "kind": "iphone",
    "goesTo": [
      "Settings"
    ]
  },
  {
    "name": "ProPaymentFailed",
    "title": "Pro · payment failed, retries and 7-day grace",
    "kind": "iphone",
    "goesTo": [
      "ProBilling"
    ]
  },
  {
    "name": "LiveNow",
    "title": "Live · watch and shop",
    "kind": "iphone",
    "goesTo": [
      "Checkout",
      "Designer",
      "Main",
      "Report"
    ]
  },
  {
    "name": "GoLive",
    "title": "Go live · seller setup",
    "kind": "iphone",
    "goesTo": [
      "LiveHost",
      "ProPlans",
      "Sellers"
    ]
  },
  {
    "name": "LiveHost",
    "title": "Live · host console",
    "kind": "iphone",
    "goesTo": [
      "LiveSummary"
    ]
  },
  {
    "name": "LiveSummary",
    "title": "Live summary & replay",
    "kind": "iphone",
    "goesTo": [
      "GoLive",
      "ProPromote",
      "Sellers"
    ]
  },
  {
    "name": "Collabs",
    "title": "Collabs · paid briefs and gifts (creator)",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings",
      "CreatorPayTerms"
    ]
  },
  {
    "name": "BrandCollabs",
    "title": "Post a collab (brand)",
    "kind": "iphone",
    "goesTo": [
      "AngleProofBrief",
      "Sellers"
    ]
  },
  {
    "name": "CreatorPayTerms",
    "title": "How you get paid · all creator money terms",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings",
      "Terms"
    ]
  },
  {
    "name": "ShopifyImport",
    "title": "Import from Shopify",
    "kind": "iphone",
    "goesTo": [
      "SellerSetup"
    ]
  },
  {
    "name": "AngleProof",
    "title": "Angle Proof · guided four-shot camera",
    "kind": "iphone",
    "goesTo": [
      "AngleProofInfo",
      "AngleProofReview",
      "Capture"
    ]
  },
  {
    "name": "AngleProofReview",
    "title": "Angle Proof · review and badge",
    "kind": "iphone",
    "goesTo": [
      "AngleProof",
      "Compare"
    ]
  },
  {
    "name": "AngleProofInfo",
    "title": "Angle Proof · how it works",
    "kind": "iphone",
    "goesTo": [
      "AngleProof",
      "AngleProofBrief"
    ]
  },
  {
    "name": "AngleProofBrief",
    "title": "Angle Proof brief (brand pays)",
    "kind": "iphone",
    "goesTo": [
      "BrandCollabs"
    ]
  },
  {
    "name": "Compare",
    "title": "Compare two Angle Proof looks",
    "kind": "iphone",
    "goesTo": [
      "Product"
    ]
  },
  {
    "name": "FitProfile",
    "title": "Fit Twins · your fit, once",
    "kind": "iphone",
    "goesTo": [
      "FitTwins",
      "Settings"
    ]
  },
  {
    "name": "FitTwins",
    "title": "Fit Twins · feed",
    "kind": "iphone",
    "goesTo": [
      "FitProfile",
      "NewMessage",
      "Product"
    ]
  },
  {
    "name": "FitScore",
    "title": "Fit Score · return rate sets the split",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings"
    ]
  },
  {
    "name": "MadeToDemand",
    "title": "Made to Demand · pre-order",
    "kind": "iphone",
    "goesTo": [
      "Drops",
      "NewMessage"
    ]
  },
  {
    "name": "DemandStudio",
    "title": "Made to Demand · designer setup",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "Occasion",
    "title": "Wearing it to… · occasion, city, weather",
    "kind": "iphone",
    "goesTo": [
      "Highlights",
      "Look",
      "Search"
    ]
  },
  {
    "name": "Resell",
    "title": "Resell · original clips go with it",
    "kind": "iphone",
    "goesTo": [
      "Orders"
    ]
  },
  {
    "name": "FitTags",
    "title": "Create 3b · How it fits (height, size worn, fit)",
    "kind": "iphone",
    "goesTo": [
      "AddSound",
      "Tag"
    ]
  },
  {
    "name": "BuiltLikeMe",
    "title": "Search · People built like me",
    "kind": "iphone",
    "goesTo": [
      "FitProfile",
      "Product",
      "Search"
    ]
  },
  {
    "name": "FitReport",
    "title": "Seller · Fit report",
    "kind": "iphone",
    "goesTo": [
      "CreatorCommission",
      "Sellers"
    ]
  },
  {
    "name": "PayoutTimeline",
    "title": "Creator · paid per order",
    "kind": "iphone",
    "goesTo": [
      "CreatorEarnings"
    ]
  },
  {
    "name": "IndieLabels",
    "title": "Seller · Small labels, featured drops, Runway Week",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "RunwayWeek",
    "title": "Runway Week · independent labels",
    "kind": "iphone",
    "goesTo": [
      "Drops",
      "NewMessage"
    ]
  },
  {
    "name": "AddSound",
    "title": "Create 3c · Add a sound · licensed library only",
    "kind": "iphone",
    "goesTo": [
      "FitTags",
      "Posting"
    ]
  },
  {
    "name": "DuoMainOuter",
    "title": "iPhone Duo · outer · Feed",
    "kind": "iphone-duo",
    "goesTo": []
  },
  {
    "name": "DuoMainInner",
    "title": "iPhone Duo · inner · Feed",
    "kind": "iphone-duo",
    "goesTo": [
      "Capture",
      "DuoHighlightsInner",
      "DuoProfileInner",
      "DuoRunwayInner"
    ]
  },
  {
    "name": "DuoRunwayOuter",
    "title": "iPhone Duo · outer · Runway",
    "kind": "iphone-duo",
    "goesTo": []
  },
  {
    "name": "DuoRunwayInner",
    "title": "iPhone Duo · inner · Runway",
    "kind": "iphone-duo",
    "goesTo": [
      "Capture",
      "DuoHighlightsInner",
      "DuoMainInner",
      "DuoProfileInner"
    ]
  },
  {
    "name": "DuoHighlightsOuter",
    "title": "iPhone Duo · outer · Editorial",
    "kind": "iphone-duo",
    "goesTo": []
  },
  {
    "name": "DuoHighlightsInner",
    "title": "iPhone Duo · inner · Editorial",
    "kind": "iphone-duo",
    "goesTo": [
      "Capture",
      "DuoMainInner",
      "DuoProfileInner",
      "DuoRunwayInner"
    ]
  },
  {
    "name": "DuoProfileOuter",
    "title": "iPhone Duo · outer · Me",
    "kind": "iphone-duo",
    "goesTo": []
  },
  {
    "name": "DuoProfileInner",
    "title": "iPhone Duo · inner · Me",
    "kind": "iphone-duo",
    "goesTo": [
      "Capture",
      "DuoHighlightsInner",
      "DuoMainInner",
      "DuoRunwayInner"
    ]
  },
  {
    "name": "TVMain",
    "title": "4K display · Feed",
    "kind": "tv-4k",
    "goesTo": [
      "Capture",
      "TVHighlights",
      "TVProfile",
      "TVRunway"
    ]
  },
  {
    "name": "TVRunway",
    "title": "4K display · Runway",
    "kind": "tv-4k",
    "goesTo": [
      "Capture",
      "TVHighlights",
      "TVMain",
      "TVProfile"
    ]
  },
  {
    "name": "TVHighlights",
    "title": "4K display · Editorial",
    "kind": "tv-4k",
    "goesTo": [
      "Capture",
      "TVMain",
      "TVProfile",
      "TVRunway"
    ]
  },
  {
    "name": "TVProfile",
    "title": "4K display · Me",
    "kind": "tv-4k",
    "goesTo": [
      "Capture",
      "TVHighlights",
      "TVMain",
      "TVRunway"
    ]
  },
  {
    "name": "SponsorPose",
    "title": "Brand · sponsored pose or listing, matched to shopper filters, per click",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "FitCasting",
    "title": "Brand · Fit Casting, PoseClip takes 25%",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "FitLab",
    "title": "Brand · Fit Lab sample panel",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "FitPassport",
    "title": "Brand site · Sign in with PoseClip Fit",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  },
  {
    "name": "FitVerified",
    "title": "Fit-verified badge and 25% tier",
    "kind": "iphone",
    "goesTo": [
      "Product"
    ]
  },
  {
    "name": "WelcomeOffer",
    "title": "Brand-funded welcome offer · brand pays per claim",
    "kind": "iphone",
    "goesTo": [
      "Notifications"
    ]
  },
  {
    "name": "FeedAd",
    "title": "In-feed shoppable clip · free accounts only",
    "kind": "iphone",
    "goesTo": [
      "PrivacyChoices",
      "Product"
    ]
  },
  {
    "name": "Placements",
    "title": "Featured drops and Runway Week · flat fees",
    "kind": "iphone",
    "goesTo": [
      "Sellers"
    ]
  }
];
export const SCREEN_BY_NAME: Record<string, ScreenMeta> = Object.fromEntries(SCREENS.map((s) => [s.name, s]));
export type IphoneScreenName = 'Main' | 'Look' | 'Angles' | 'Runway' | 'Highlights' | 'Capture' | 'Clips' | 'Tag' | 'VideoEdit' | 'Profile' | 'Designer' | 'Search' | 'Notifications' | 'Comments' | 'PersonProfile' | 'Product' | 'Bag' | 'Confirmed' | 'ReviewVideo' | 'SizeGuide' | 'CompleteLook' | 'Welcome' | 'SignUp' | 'Interests' | 'Splash' | 'PrivacyChoices' | 'ParentConsent' | 'ParentApprove' | 'ParentTools' | 'ConsentAppeal' | 'ProVerify' | 'Inbox' | 'Chat' | 'Unfollow' | 'Block' | 'NewMessage' | 'ChatOptions' | 'Sellers' | 'Verified' | 'Storefront' | 'SellerVerify' | 'Help' | 'FAQ' | 'Contact' | 'Terms' | 'Login' | 'Permissions' | 'Settings' | 'EditProfile' | 'Followers' | 'Report' | 'DeleteAccount' | 'DataExport' | 'TakeItDown' | 'MessagePrivacy' | 'MessagePrivacyTeen' | 'Waitlist' | 'AccessEmail' | 'AccessCode' | 'SetPassword' | 'Invites' | 'Checkout' | 'Orders' | 'SellerSetup' | 'AddPiece' | 'Drops' | 'Posting' | 'Offline' | 'PaymentDeclined' | 'CancelOrder' | 'ParentApproval' | 'AdultOnly' | 'Withdraw' | 'TrackPackage' | 'LockScreen' | 'DropLive' | 'AlertSettings' | 'CommunityGuidelines' | 'PrivacyPolicy' | 'AccountStatus' | 'Appeal' | 'BlockedAccounts' | 'FollowRequests' | 'LookOptions' | 'ReturnRequest' | 'SellerFulfill' | 'CoachFeed' | 'CoachCapture' | 'CoachSeller' | 'SecuritySettings' | 'PasskeySetup' | 'PasscodeSetup' | 'AppLock' | 'TwoStep' | 'CreatorEarnings' | 'Wallet' | 'Payouts' | 'PayoutBank' | 'WalletAddCard' | 'WalletAddAddress' | 'CashOut' | 'TaxInfo' | 'TaxW9' | 'TaxW8BEN' | 'ProInsights' | 'ProPlans' | 'ProCheckout' | 'CreatorCommission' | 'ProBilling' | 'ProFounding' | 'ProAnalytics' | 'ProStorefront' | 'ProFeatureDrop' | 'ProPromote' | 'ProSizeRun' | 'Insider' | 'ProPaymentFailed' | 'LiveNow' | 'GoLive' | 'LiveHost' | 'LiveSummary' | 'Collabs' | 'BrandCollabs' | 'CreatorPayTerms' | 'ShopifyImport' | 'AngleProof' | 'AngleProofReview' | 'AngleProofInfo' | 'AngleProofBrief' | 'Compare' | 'FitProfile' | 'FitTwins' | 'FitScore' | 'MadeToDemand' | 'DemandStudio' | 'Occasion' | 'Resell' | 'FitTags' | 'BuiltLikeMe' | 'FitReport' | 'PayoutTimeline' | 'IndieLabels' | 'RunwayWeek' | 'AddSound' | 'SponsorPose' | 'FitCasting' | 'FitLab' | 'FitPassport' | 'FitVerified' | 'WelcomeOffer' | 'FeedAd' | 'Placements';
