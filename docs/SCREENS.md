# POSECLIP · Screen inventory and navigation map

Totals: 14 spec, 152 iphone, 19 staff-web, 8 iphone-duo, 4 tv-4k

Generated from the published design canvas. Every file named here is in `design/`. Open it in a browser to see the screen; its `<script type="text/x-dc">` block holds the sample data and interaction logic.

Kinds: **iphone** = 390 × 844 pt iPhone screen to build in the app. **iphone-duo** / **tv-4k** = other display sizes, build after launch. **staff-web** = internal web dashboard, a separate web project, not in the iPhone app. **spec** = reference sheet, not a screen.

| # | Screen | File | Kind | Goes to | Reached from |
|---|---|---|---|---|---|
|  | Motion system · springs, safe areas, tab bar | `MotionSystem` | spec | — | — |
|  | Multi-angle mark · the angle ring | `AngleMark` | spec | — | — |
|  | Logo · Three directions | `LogoDirections` | spec | — | — |
|  | Feed 1 · Pose (full screen) | `Main` | iphone | Angles, Bag, Capture, Comments, Designer, Highlights, LiveNow, Look, NewMessage, Product, Profile, Runway, Search | Angles, AppLock, AppStates, Block, Capture, Chat, CoachCapture, CoachFeed, Comments, Confirmed, CreatorEarnings, Designer, Highlights, Inbox, LiveNow, Login, Look, LookOptions, Notifications, Offline, ParentApproval, PersonProfile, Product, Profile, Report, Runway, Search, Storefront, Welcome |
|  | Staff · Overview | `StaffOverview` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Feed 2 · Photos | `Look` | iphone | Angles, Capture, Comments, CompleteLook, Highlights, LookOptions, Main, NewMessage, Product, Profile, Runway | Angles, CoachFeed, CompleteLook, LookOptions, Main, Occasion, Product, Report |
|  | Feed 3 · Angles clip | `Angles` | iphone | Capture, Comments, Highlights, Look, LookOptions, Main, Profile, Runway | CoachFeed, Comments, CreatorEarnings, Look, Main, PersonProfile, Posting, ProAnalytics, Profile, SizeGuide |
|  | Coach marks · rules | `CoachRules` | spec | — | — |
|  | Runway clips | `Runway` | iphone | Capture, Comments, Designer, Highlights, Main, NewMessage, Product, Profile | Angles, CoachFeed, Drops, Highlights, Inbox, LockScreen, Look, Main, Notifications, PersonProfile, Profile, Search |
|  | Staff · Reports queue | `StaffReports` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffSellers, StaffTax, StaffTeam | StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffSellers, StaffTax, StaffTeam |
|  | Editorial highlights & model reels | `Highlights` | iphone | Capture, Comments, Designer, FeedAd, Main, NewMessage, Profile, Runway | Angles, CoachFeed, Inbox, Look, Main, Notifications, Occasion, PersonProfile, Profile, Runway, Search |
|  | Spec · creator commission rules | `CommissionRules` | spec | — | — |
|  | Staff · Appeals | `StaffAppeals` | staff-web | SecOverview, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam | StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Staff · Seller verification | `StaffSellers` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffTax, StaffTeam | StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffTax, StaffTeam |
|  | Staff · Legal (INFORM, takedowns, requests, disclosure) | `StaffLegal` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam | StaffAppeals, StaffEditorial, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Logo · A Play-P, primary system | `LogoPrimary` | spec | — | — |
|  | Staff · Orders & refunds | `StaffOrders` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffLegal, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam | StaffAppeals, StaffEditorial, StaffLegal, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Staff · People (account lookup) | `StaffPerson` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffReports, StaffSellers, StaffTax, StaffTeam | StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Staff · Editorial & drops | `StaffEditorial` | staff-web | SecOverview, StaffAppeals, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam | StaffAppeals, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Staff · Team, roles & audit log | `StaffTeam` | staff-web | SecOverview, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax | StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax |
|  | Staff · Creator tax (W-9, W-8BEN, 1099s) | `StaffTax` | staff-web | SecOverview, SecSensitive, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTeam | StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTeam |
|  | Create 1 · The shoot · auto-angle capture | `Capture` | iphone | AngleProof, Clips, Main | AdultOnly, AngleProof, Angles, AppStates, Clips, CoachCapture, CoachFeed, Confirmed, DuoHighlightsInner, DuoMainInner, DuoProfileInner, DuoRunwayInner, Highlights, Inbox, Look, Main, Notifications, PersonProfile, Profile, Runway, Search, TVHighlights, TVMain, TVProfile, TVRunway |
|  | Create 2 · Contact sheet | `Clips` | iphone | Capture, VideoEdit | Capture, VideoEdit |
|  | Create 3 · The pieces | `Tag` | iphone | FitTags, VideoEdit | FitTags, LookOptions, VideoEdit |
|  | Create 2b · Edit video · overlays (Outfit of the week, GRWM), text, trim, captions | `VideoEdit` | iphone | AddSound, Clips, Tag | Clips, Tag |
|  | App states · loading, empty, error, no results | `AppStates` | spec | AlertSettings, Capture, Help, Main, Search | — |
|  | Logo · App icon & favicon | `LogoIcon` | spec | — | — |
|  | Profile · My lookbook | `Profile` | iphone | Angles, Capture, CreatorEarnings, EditProfile, Followers, Highlights, Inbox, Main, NewMessage, Notifications, Runway, Settings | Angles, CoachFeed, Comments, CreatorEarnings, EditProfile, Followers, Highlights, Inbox, Look, LookOptions, Main, Notifications, Offline, PersonProfile, Runway, Search, Settings |
|  | Designer profile | `Designer` | iphone | Chat, LiveNow, Main, NewMessage, Product, Report, Storefront, Unfollow | Block, Chat, ChatOptions, CoachFeed, Comments, Drops, Followers, Highlights, LiveNow, Main, Notifications, Product, Runway, Search, Storefront, Unfollow |
|  | Search & discover | `Search` | iphone | BuiltLikeMe, Capture, Designer, Highlights, Main, Occasion, Product, Profile, Runway | AppStates, BuiltLikeMe, CoachFeed, Main, Occasion |
|  | Activity | `Notifications` | iphone | AccountStatus, Capture, Comments, CreatorEarnings, Designer, DropLive, Drops, FollowRequests, Highlights, Main, Profile, Runway, TrackPackage, WelcomeOffer | Drops, Profile, Storefront, WelcomeOffer |
|  | Comments | `Comments` | iphone | Angles, Block, Designer, Main, PersonProfile, Profile, Report | Angles, CoachFeed, Highlights, Look, Main, Notifications, Runway |
|  | Another person’s profile · follow, message, share, mute, restrict, report, block | `PersonProfile` | iphone | Angles, Block, Capture, Chat, Followers, Highlights, Main, NewMessage, Profile, Report, Runway | Comments, FollowRequests, Followers |
|  | Spec · US compliance matrix | `ComplianceMatrix` | spec | — | — |
|  | Spec · POSECLIP contact directory | `ContactDirectory` | spec | — | — |
|  | Spec · Region rules (US, Canada, UK, EU) | `RegionRules` | spec | — | — |
|  | Logo · New clip & angle icons | `LogoClip` | spec | — | — |
|  | Security · Overview | `SecOverview` | staff-web | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecPrivacy, SecSensitive, SecVulns, StaffOverview | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecPrivacy, SecSensitive, SecVulns, StaffAppeals, StaffEditorial, StaffLegal, StaffOrders, StaffOverview, StaffPerson, StaffReports, StaffSellers, StaffTax, StaffTeam |
|  | Security · Threat alerts | `SecAlerts` | staff-web | SecAccess, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns, StaffOverview | SecAccess, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns |
|  | Security · Incidents | `SecIncidents` | staff-web | SecAccess, SecAlerts, SecFraud, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns, StaffOverview | SecAccess, SecAlerts, SecFraud, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns |
|  | Security · Vulnerabilities | `SecVulns` | staff-web | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, StaffOverview | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive |
|  | Shop 1 · Piece, ratings & reviews | `Product` | iphone | Bag, BuiltLikeMe, Chat, Compare, Designer, FitTwins, FitVerified, Look, Main, NewMessage, Report, ReviewVideo, SizeGuide | Bag, BuiltLikeMe, CoachFeed, CoachSeller, Compare, Designer, DropLive, Drops, FeedAd, FitTwins, FitVerified, LockScreen, Look, Main, ReviewVideo, Runway, Search, Sellers, SizeGuide, Storefront |
|  | Shop 2 · Bag | `Bag` | iphone | Checkout, Product | Chat, Checkout, CompleteLook, Main, ParentApproval, Product, ReviewVideo, Storefront |
|  | Shop 3 · Order confirmed | `Confirmed` | iphone | Capture, Main, Orders | Checkout, ParentApproval, PaymentDeclined |
|  | Shop 4 · Video review | `ReviewVideo` | iphone | Bag, NewMessage, Product | Orders, Product |
|  | Shop · Size guide | `SizeGuide` | iphone | Angles, Product | Product |
|  | Shop 1b · Complete the look · every piece in your size, one tap | `CompleteLook` | iphone | Bag, Look | Look |
|  | Logo · Clip-P system | `LogoClipSystem` | spec | — | — |
|  | Security · Access & secrets | `SecAccess` | staff-web | SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns, StaffOverview | SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns |
|  | Security · Payment fraud | `SecFraud` | staff-web | SecAccess, SecAlerts, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns, StaffOverview | SecAccess, SecAlerts, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecSensitive, SecVulns |
|  | Security · Privacy requests | `SecPrivacy` | staff-web | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecSensitive, SecVulns, StaffOverview | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecSensitive, SecVulns |
|  | Security · Sensitive data access | `SecSensitive` | staff-web | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecVulns, StaffOverview | SecAccess, SecAlerts, SecFraud, SecIncidents, SecMonitor, SecOverview, SecPrivacy, SecVulns, StaffTax |
|  | Logo · FINAL — Angle-Clip | `LogoAngleClip` | spec | — | — |
|  | Start 1 · Welcome | `Welcome` | iphone | Login, Main, SignUp | ConsentAppeal, DeleteAccount, Invites, Login, Settings, SignUp, Splash, Waitlist |
|  | Start 2 · Create account | `SignUp` | iphone | Interests, ParentConsent, PrivacyChoices, ProVerify, Terms, Welcome | AccessCode, Interests, Login, ParentConsent, ProVerify, Welcome |
|  | Start 3 · Build your book | `Interests` | iphone | Permissions, SignUp | PrivacyChoices, ProVerify, SignUp, Terms |
|  | Start 0 · Splash | `Splash` | iphone | Welcome | — |
|  | Onboarding · Privacy choices (Canada, UK, EU) | `PrivacyChoices` | iphone | Interests, PrivacyPolicy, Settings | FeedAd, ProVerify, Settings, SignUp |
|  | Start 2b · Ask a parent (16–17) | `ParentConsent` | iphone | ConsentAppeal, ParentApprove, SignUp | ParentApprove, SignUp |
|  | Parent · approve account | `ParentApprove` | iphone | ParentConsent, ParentTools, PrivacyPolicy, Terms | ParentConsent, ParentTools |
|  | Parent · Parent tools | `ParentTools` | iphone | ParentApprove | ParentApprove |
|  | Account blocked · appeal with documents | `ConsentAppeal` | iphone | Help, Welcome | ParentConsent |
|  | Start 2c · Verify pro account · creator, designer, brand, manufacturer, business | `ProVerify` | iphone | Interests, PrivacyChoices, SignUp | SignUp |
|  | Security · Account monitoring | `SecMonitor` | staff-web | SecAccess, SecAlerts, SecFraud, SecIncidents, SecOverview, SecPrivacy, SecSensitive, SecVulns, StaffOverview | SecAccess, SecAlerts, SecFraud, SecIncidents, SecOverview, SecPrivacy, SecSensitive, SecVulns |
|  | Inbox | `Inbox` | iphone | Capture, Chat, Highlights, Main, NewMessage, Profile, Runway | Chat, ChatOptions, CoachSeller, Help, NewMessage, Profile, Sellers |
|  | Message thread | `Chat` | iphone | Bag, ChatOptions, Designer, Inbox, Main | ChatOptions, Designer, Inbox, NewMessage, Orders, PersonProfile, Product, Storefront, TrackPackage |
|  | Unfollow | `Unfollow` | iphone | Designer | Designer |
|  | Block | `Block` | iphone | Designer, Main | Comments, Contact, LookOptions, PersonProfile, Report |
|  | Inbox · new message, pick who | `NewMessage` | iphone | Chat, Inbox | Designer, Drops, FitTwins, Highlights, Inbox, Look, MadeToDemand, Main, PersonProfile, Posting, Product, Profile, ReviewVideo, Runway, RunwayWeek, Storefront |
|  | Message thread · options | `ChatOptions` | iphone | BlockedAccounts, Chat, Designer, Inbox, Report | Chat |
|  | Seller hub | `Sellers` | iphone | AddPiece, BrandCollabs, CreatorCommission, DemandStudio, FitCasting, FitLab, FitPassport, FitReport, GoLive, Help, Inbox, IndieLabels, LiveSummary, Payouts, Placements, ProAnalytics, ProFeatureDrop, ProInsights, ProPlans, ProPromote, ProSizeRun, ProStorefront, Product, SellerFulfill, SellerVerify, ShopifyImport, SponsorPose, Storefront | BrandCollabs, CoachSeller, CreatorCommission, DemandStudio, FitCasting, FitLab, FitPassport, FitReport, GoLive, Help, IndieLabels, LiveSummary, Payouts, Placements, ProAnalytics, ProCheckout, ProFeatureDrop, ProInsights, ProPlans, ProPromote, ProSizeRun, ProStorefront, SellerFulfill, SellerVerify, Settings, SponsorPose |
|  | Get verified | `Verified` | iphone | Help | Help, SellerSetup |
|  | Seller storefront · magazine slideshow | `Storefront` | iphone | Bag, Chat, Designer, Main, NewMessage, Notifications, Product | AddPiece, CoachSeller, Designer, DropLive, Drops, ProStorefront, Sellers |
|  | Seller · confirm business details (INFORM Act) | `SellerVerify` | iphone | Sellers | Sellers |
|  | Help center | `Help` | iphone | AccountStatus, BlockedAccounts, CoachCapture, CoachFeed, CoachSeller, CommunityGuidelines, Contact, FAQ, Inbox, Offline, PrivacyPolicy, Sellers, Settings, TakeItDown, Terms, Verified | AccessCode, AppStates, CoachSeller, CommunityGuidelines, ConsentAppeal, Contact, FAQ, Orders, Sellers, Settings, TakeItDown, Terms, Verified |
|  | FAQ | `FAQ` | iphone | Contact, Help | Contact, Help |
|  | Contact us | `Contact` | iphone | Block, FAQ, Help | FAQ, Help |
|  | Terms & conditions | `Terms` | iphone | CommunityGuidelines, Help, Interests, PrivacyPolicy | CreatorPayTerms, Help, ParentApprove, Settings, SignUp |
|  | Start 4 · Log in | `Login` | iphone | AppLock, Main, SignUp, Welcome | AppLock, Welcome |
|  | Start 5 · Camera & alerts | `Permissions` | iphone | Waitlist | Interests |
|  | Settings | `Settings` | iphone | AccountStatus, AlertSettings, BlockedAccounts, CommunityGuidelines, CreatorEarnings, DataExport, DeleteAccount, EditProfile, FitPassport, FitProfile, FollowRequests, Help, Insider, MessagePrivacy, Orders, Payouts, PrivacyChoices, PrivacyPolicy, ProBilling, Profile, Report, SecuritySettings, SellerSetup, Sellers, TaxInfo, Terms, Wallet, Welcome | AccountStatus, AlertSettings, BlockedAccounts, DataExport, DeleteAccount, FitProfile, Help, Insider, MessagePrivacy, MessagePrivacyTeen, Orders, PrivacyChoices, PrivacyPolicy, ProBilling, Profile, SecuritySettings, SellerSetup, Wallet |
|  | Edit profile | `EditProfile` | iphone | Profile | Profile, SetPassword, Settings |
|  | Followers & following | `Followers` | iphone | Designer, FollowRequests, PersonProfile, Profile | FollowRequests, PersonProfile, Profile |
|  | Report a look | `Report` | iphone | Block, Look, Main, TakeItDown | ChatOptions, Comments, CommunityGuidelines, Designer, LiveNow, LookOptions, PersonProfile, Product, Settings |
|  | Delete account | `DeleteAccount` | iphone | Settings, Welcome | DataExport, PrivacyPolicy, Settings |
|  | Settings · download your data | `DataExport` | iphone | DeleteAccount, PrivacyPolicy, Settings | PrivacyPolicy, Settings |
|  | Safety · Take It Down removal request (48 h) | `TakeItDown` | iphone | Help | Help, Report |
|  | Settings · who can message you | `MessagePrivacy` | iphone | BlockedAccounts, MessagePrivacyTeen, Settings | Settings |
|  | Settings · who can message you (under 18, locked) | `MessagePrivacyTeen` | iphone | BlockedAccounts, Settings | MessagePrivacy |
|  | Waitlist · maximum capacity, 4 invites when open | `Waitlist` | iphone | AccessEmail, CoachFeed, Welcome | AccessEmail, Permissions |
|  | Waitlist · Spot open · email with code | `AccessEmail` | iphone | AccessCode, Waitlist | AccessCode, Waitlist |
|  | Waitlist · Enter access or referral code | `AccessCode` | iphone | AccessEmail, Help, SetPassword, SignUp | AccessEmail, SetPassword |
|  | Waitlist · New password · username kept | `SetPassword` | iphone | AccessCode, EditProfile, Invites | AccessCode |
|  | Waitlist · In · 4 invites with their own codes | `Invites` | iphone | CoachFeed, Welcome | SetPassword |
|  | Shop 2b · Checkout | `Checkout` | iphone | Bag, Confirmed, ParentApproval, PaymentDeclined, Wallet | Bag, LiveNow, ParentApproval, PaymentDeclined |
|  | Orders & tracking | `Orders` | iphone | CancelOrder, Chat, Help, Resell, ReturnRequest, ReviewVideo, Settings, TrackPackage, Withdraw | CancelOrder, Confirmed, Resell, ReturnRequest, Settings, TrackPackage, Withdraw |
|  | Sell on POSECLIP · setup | `SellerSetup` | iphone | AddPiece, AdultOnly, CoachSeller, CreatorCommission, ProPlans, Settings, ShopifyImport, Verified | AddPiece, AdultOnly, Settings, ShopifyImport |
|  | Add a piece | `AddPiece` | iphone | CreatorCommission, SellerSetup, Storefront | CoachSeller, SellerSetup, Sellers |
|  | Drops calendar | `Drops` | iphone | AlertSettings, Designer, DropLive, LiveNow, MadeToDemand, NewMessage, Notifications, Product, Runway, RunwayWeek, Storefront | DropLive, LockScreen, MadeToDemand, Notifications, RunwayWeek |
|  | Create 4 · Posting | `Posting` | iphone | AddSound, Angles, NewMessage | AddSound |
|  | Offline | `Offline` | iphone | Main, Profile | Help |
|  | Shop · card declined at checkout | `PaymentDeclined` | iphone | Checkout, Confirmed, WalletAddCard | Checkout |
|  | Orders · cancel before it ships | `CancelOrder` | iphone | Orders | Orders |
|  | Shop 2c · Parent approval · under-18 orders | `ParentApproval` | iphone | Bag, Checkout, Confirmed, Main | Checkout |
|  | Sell on POSECLIP · Selling is 18+ · what under-18s see | `AdultOnly` | iphone | Capture, SellerSetup | CreatorEarnings, SellerSetup |
|  | Orders · Withdraw from contract (EU, UK) | `Withdraw` | iphone | Orders | Orders |
|  | Track package | `TrackPackage` | iphone | Chat, Orders | LockScreen, Notifications, Orders |
|  | Alerts on the lock screen | `LockScreen` | iphone | DropLive, Drops, Product, Runway, TrackPackage | AlertSettings |
|  | Drop is live | `DropLive` | iphone | Drops, Product, Storefront | Drops, LockScreen, Notifications |
|  | Notification settings | `AlertSettings` | iphone | LockScreen, Settings | AppStates, Drops, Settings |
|  | Community guidelines | `CommunityGuidelines` | iphone | AccountStatus, Help, Report | AccountStatus, Help, Settings, Terms |
|  | Privacy policy | `PrivacyPolicy` | iphone | DataExport, DeleteAccount, Settings | DataExport, Help, ParentApprove, PrivacyChoices, Settings, Terms |
|  | Account status | `AccountStatus` | iphone | Appeal, CommunityGuidelines, Settings | Appeal, CommunityGuidelines, Help, Notifications, Settings |
|  | Appeal a decision | `Appeal` | iphone | AccountStatus | AccountStatus |
|  | Blocked & muted | `BlockedAccounts` | iphone | Settings | ChatOptions, Help, LookOptions, MessagePrivacy, MessagePrivacyTeen, Settings |
|  | Follow requests & suggestions | `FollowRequests` | iphone | Followers, PersonProfile | Followers, Notifications, Settings |
|  | Look options (•••) | `LookOptions` | iphone | Block, BlockedAccounts, Look, Main, Profile, Report, Tag | Angles, Look |
|  | Start a return | `ReturnRequest` | iphone | Orders | Orders |
|  | Seller · ship an order | `SellerFulfill` | iphone | Sellers | CoachSeller, Sellers |
|  | Coach marks · feed tour | `CoachFeed` | iphone | Angles, Capture, CoachCapture, Comments, Designer, Highlights, Look, Main, Product, Profile, Runway, Search | Help, Invites, Waitlist |
|  | Coach marks · camera tour | `CoachCapture` | iphone | Capture, Main | CoachFeed, Help |
|  | Coach marks · seller tour | `CoachSeller` | iphone | AddPiece, Help, Inbox, Payouts, Product, SellerFulfill, Sellers, Storefront | Help, SellerSetup |
|  | Sign-in & security | `SecuritySettings` | iphone | AppLock, PasscodeSetup, PasskeySetup, Settings, TwoStep | PasscodeSetup, PasskeySetup, Settings, TwoStep |
|  | Passkey setup · Face ID | `PasskeySetup` | iphone | SecuritySettings | SecuritySettings |
|  | App passcode setup | `PasscodeSetup` | iphone | SecuritySettings | SecuritySettings |
|  | Locked · Face ID or passcode | `AppLock` | iphone | Login, Main | Login, SecuritySettings |
|  | Two-step verification | `TwoStep` | iphone | SecuritySettings | SecuritySettings |
|  | Creator credit | `CreatorEarnings` | iphone | AdultOnly, Angles, CashOut, Collabs, CreatorPayTerms, FitScore, Main, PayoutTimeline, Profile, TaxInfo, Wallet | CashOut, Collabs, CreatorPayTerms, FitScore, Notifications, PayoutTimeline, Profile, Settings, TaxInfo, Wallet |
|  | Wallet · payment & addresses | `Wallet` | iphone | CreatorEarnings, Settings, WalletAddAddress, WalletAddCard | Checkout, CreatorEarnings, ProBilling, Settings, WalletAddAddress, WalletAddCard |
|  | Seller payouts | `Payouts` | iphone | CreatorCommission, PayoutBank, Sellers | CoachSeller, PayoutBank, Sellers, Settings |
|  | Money · change bank account (Stripe) | `PayoutBank` | iphone | Payouts | Payouts |
|  | Money · add a card | `WalletAddCard` | iphone | Wallet | PaymentDeclined, Wallet |
|  | Money · add an address | `WalletAddAddress` | iphone | Wallet | Wallet |
|  | Money · creator cash-out ($100 min, W-9 first) | `CashOut` | iphone | CreatorEarnings, CreatorPayTerms, TaxInfo | CreatorEarnings, TaxW8BEN, TaxW9 |
|  | Tax · creator tax information | `TaxInfo` | iphone | CreatorEarnings, TaxW8BEN, TaxW9 | CashOut, CreatorEarnings, Settings, TaxW8BEN, TaxW9 |
|  | Tax · Form W-9 (US) | `TaxW9` | iphone | CashOut, TaxInfo | TaxInfo |
|  | Tax · Form W-8BEN (outside US) | `TaxW8BEN` | iphone | CashOut, TaxInfo | TaxInfo |
|  | Pro · free numbers + upsell | `ProInsights` | iphone | ProPlans, Sellers | Sellers |
|  | Pro · plans: Free vs Pro · $29/mo | `ProPlans` | iphone | ProCheckout, ProFounding, Sellers | GoLive, ProAnalytics, ProBilling, ProCheckout, ProFeatureDrop, ProFounding, ProInsights, ProPromote, ProStorefront, SellerSetup, Sellers |
|  | Pro · checkout with free trial | `ProCheckout` | iphone | ProAnalytics, ProBilling, ProFeatureDrop, ProPlans, ProPromote, ProStorefront, Sellers | ProPlans |
|  | Seller Hub fee · 20% + card fee; creator 10% when their look sold it, else POSECLIP keeps 20% | `CreatorCommission` | iphone | Sellers | AddPiece, FitReport, Payouts, SellerSetup, Sellers |
|  | Pro · plan & billing, pause before cancel | `ProBilling` | iphone | ProPaymentFailed, ProPlans, Settings, Wallet | ProCheckout, ProPaymentFailed, Settings |
|  | Pro · founding brand offer | `ProFounding` | iphone | ProAnalytics, ProPlans | ProPlans |
|  | Pro · which looks and angles sell | `ProAnalytics` | iphone | Angles, ProPlans, Sellers | ProCheckout, ProFounding, Sellers |
|  | Pro · magazine storefront (gated) | `ProStorefront` | iphone | ProPlans, Sellers, Storefront | ProCheckout, Sellers |
|  | Pro · featured drop (gated) | `ProFeatureDrop` | iphone | ProPlans, Sellers | ProCheckout, Sellers |
|  | Pro · promoted looks (gated) | `ProPromote` | iphone | ProPlans, Sellers | LiveSummary, ProCheckout, Sellers |
|  | Pro · Size-Run demand by size (Seller Hub Pro, $29/mo) | `ProSizeRun` | iphone | MadeToDemand, Sellers | Sellers |
|  | Later · shopper Insider tier | `Insider` | iphone | Settings | Settings |
|  | Pro · payment failed, retries and 7-day grace | `ProPaymentFailed` | iphone | ProBilling | ProBilling |
|  | Live · watch and shop | `LiveNow` | iphone | Checkout, Designer, Main, Report | Designer, Drops, Main |
|  | Go live · seller setup | `GoLive` | iphone | LiveHost, ProPlans, Sellers | LiveSummary, Sellers |
|  | Live · host console | `LiveHost` | iphone | LiveSummary | GoLive |
|  | Live summary & replay | `LiveSummary` | iphone | GoLive, ProPromote, Sellers | LiveHost, Sellers |
|  | Collabs · paid briefs and gifts (creator) | `Collabs` | iphone | CreatorEarnings, CreatorPayTerms | CreatorEarnings |
|  | Post a collab (brand) | `BrandCollabs` | iphone | AngleProofBrief, Sellers | AngleProofBrief, Sellers |
|  | How you get paid · all creator money terms | `CreatorPayTerms` | iphone | CreatorEarnings, Terms | CashOut, Collabs, CreatorEarnings |
|  | Import from Shopify | `ShopifyImport` | iphone | SellerSetup | SellerSetup, Sellers |
|  | Angle Proof · guided four-shot camera | `AngleProof` | iphone | AngleProofInfo, AngleProofReview, Capture | AngleProofInfo, AngleProofReview, Capture |
|  | Angle Proof · review and badge | `AngleProofReview` | iphone | AngleProof, Compare | AngleProof |
|  | Angle Proof · how it works | `AngleProofInfo` | iphone | AngleProof, AngleProofBrief | AngleProof |
|  | Angle Proof brief (brand pays) | `AngleProofBrief` | iphone | BrandCollabs | AngleProofInfo, BrandCollabs |
|  | Compare two Angle Proof looks | `Compare` | iphone | Product | AngleProofReview, Product |
|  | Fit Twins · your fit, once | `FitProfile` | iphone | FitTwins, Settings | BuiltLikeMe, FitTwins, Settings |
|  | Fit Twins · feed | `FitTwins` | iphone | FitProfile, NewMessage, Product | FitProfile, Product |
|  | Fit Score · return rate sets the split | `FitScore` | iphone | CreatorEarnings | CreatorEarnings |
|  | Made to Demand · pre-order | `MadeToDemand` | iphone | Drops, NewMessage | Drops, ProSizeRun |
|  | Made to Demand · designer setup | `DemandStudio` | iphone | Sellers | Sellers |
|  | Wearing it to… · occasion, city, weather | `Occasion` | iphone | Highlights, Look, Search | Search |
|  | Resell · original clips go with it | `Resell` | iphone | Orders | Orders |
|  | Create 3b · How it fits (height, size worn, fit) | `FitTags` | iphone | AddSound, Tag | AddSound, Tag |
|  | Search · People built like me | `BuiltLikeMe` | iphone | FitProfile, Product, Search | Product, Search |
|  | Seller · Fit report | `FitReport` | iphone | CreatorCommission, Sellers | Sellers |
|  | Creator · paid per order | `PayoutTimeline` | iphone | CreatorEarnings | CreatorEarnings |
|  | Seller · Small labels, featured drops, Runway Week | `IndieLabels` | iphone | Sellers | Sellers |
|  | Runway Week · independent labels | `RunwayWeek` | iphone | Drops, NewMessage | Drops |
|  | Create 3c · Add a sound · licensed library only | `AddSound` | iphone | FitTags, Posting | FitTags, Posting, VideoEdit |
|  | iPhone Duo · outer · Feed | `DuoMainOuter` | iphone-duo | — | — |
|  | iPhone Duo · inner · Feed | `DuoMainInner` | iphone-duo | Capture, DuoHighlightsInner, DuoProfileInner, DuoRunwayInner | DuoHighlightsInner, DuoProfileInner, DuoRunwayInner |
|  | iPhone Duo · outer · Runway | `DuoRunwayOuter` | iphone-duo | — | — |
|  | iPhone Duo · inner · Runway | `DuoRunwayInner` | iphone-duo | Capture, DuoHighlightsInner, DuoMainInner, DuoProfileInner | DuoHighlightsInner, DuoMainInner, DuoProfileInner |
|  | iPhone Duo · outer · Editorial | `DuoHighlightsOuter` | iphone-duo | — | — |
|  | iPhone Duo · inner · Editorial | `DuoHighlightsInner` | iphone-duo | Capture, DuoMainInner, DuoProfileInner, DuoRunwayInner | DuoMainInner, DuoProfileInner, DuoRunwayInner |
|  | iPhone Duo · outer · Me | `DuoProfileOuter` | iphone-duo | — | — |
|  | iPhone Duo · inner · Me | `DuoProfileInner` | iphone-duo | Capture, DuoHighlightsInner, DuoMainInner, DuoRunwayInner | DuoHighlightsInner, DuoMainInner, DuoRunwayInner |
| 4 | K display · Feed | `TVMain` | tv-4k | Capture, TVHighlights, TVProfile, TVRunway | TVHighlights, TVProfile, TVRunway |
| 4 | K display · Runway | `TVRunway` | tv-4k | Capture, TVHighlights, TVMain, TVProfile | TVHighlights, TVMain, TVProfile |
| 4 | K display · Editorial | `TVHighlights` | tv-4k | Capture, TVMain, TVProfile, TVRunway | TVMain, TVProfile, TVRunway |
| 4 | K display · Me | `TVProfile` | tv-4k | Capture, TVHighlights, TVMain, TVRunway | TVHighlights, TVMain, TVRunway |
|  | Brand · sponsored pose or listing, matched to shopper filters, per click | `SponsorPose` | iphone | Sellers | Sellers |
|  | Brand · Fit Casting, PoseClip takes 25% | `FitCasting` | iphone | Sellers | Sellers |
|  | Brand · Fit Lab sample panel | `FitLab` | iphone | Sellers | Sellers |
|  | Brand site · Sign in with PoseClip Fit | `FitPassport` | iphone | Sellers | Sellers, Settings |
|  | Fit-verified badge and 25% tier | `FitVerified` | iphone | Product | Product |
|  | Brand-funded welcome offer · brand pays per claim | `WelcomeOffer` | iphone | Notifications | Notifications |
|  | In-feed shoppable clip · free accounts only | `FeedAd` | iphone | PrivacyChoices, Product | Highlights |
|  | Featured drops and Runway Week · flat fees | `Placements` | iphone | Sellers | Sellers |
