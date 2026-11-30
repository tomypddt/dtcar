import type { CollectionPhoto } from "./photo-collection";

type PhotoStory = { title: string; intro?: string; photos: CollectionPhoto[] };
export const businessPhotoStories: Partial<Record<string, PhotoStory>> = {
  "vinfast-vf6-vf7-philippines": {
    "title": "Compare the VF 6 and VF 7",
    "intro": "See the VF 6 exterior in VinFast’s model photograph and the VF 7 in DT Car’s archive. Confirm the variant and available equipment when booking a viewing.",
    "photos": [
      {
        "src": "/images/ads/vinfast/vf6-front.webp",
        "caption": "VinFast VF 6, shown from the front quarter.",
        "width": 1200,
        "height": 720,
        "source": "https://vinfastauto.ph/en/vf6"
      },
      {
        "src": "/images/ads/vinfast/vf7-lisa-front.webp",
        "caption": "Lisa Dong beside the front of a VF 7.",
        "width": 590,
        "height": 382,
        "source": "https://www.facebook.com/61550266324189/posts/122363330480008877/"
      },
      {
        "src": "/images/editorial/guide-photos/dtcar-3d5b094aa6390a4781.webp",
        "caption": "Front seats and centre console in a VF 7.",
        "width": 1200,
        "height": 1200,
        "source": "https://www.facebook.com/photo.php?fbid=122277339872080883"
      }
    ]
  },
  "green-gsm-driver-application": {
    "title": "Green GSM fleet archive",
    "intro": "These photographs show earlier fleet activity. For an existing application, use the contact on your appointment confirmation.",
    "photos": [
      {
        "src": "/images/editorial/green-gsm-driver-interview-preparation.webp",
        "caption": "A group gathers beside a line of electric taxis.",
        "width": 1200,
        "height": 900,
        "source": "https://www.facebook.com/photo.php?fbid=122106483933380235"
      },
      {
        "src": "/images/editorial/electric-fleet-spare-vehicle-planning.webp",
        "caption": "Electric taxis follow a curved road.",
        "width": 1200,
        "height": 800,
        "source": "https://www.facebook.com/photo.php?fbid=122106484071380235"
      }
    ]
  },
  "green-gsm-rental-pasada": {
    "title": "Vehicles from the fleet archive",
    "intro": "Past fleet photographs are shown for reference. Check the programme status above before making arrangements.",
    "photos": [
      {
        "src": "/images/editorial/guide-photos/dtcar-8590123be562aa75ca.webp",
        "caption": "Rows of electric taxis seen from above.",
        "width": 744,
        "height": 960,
        "source": "https://www.facebook.com/photo.php?fbid=122105618289380235"
      },
      {
        "src": "/images/editorial/green-gsm-driver-job-or-ev-rental-cover.webp",
        "caption": "Parked vehicles along a tree-lined road.",
        "width": 960,
        "height": 588,
        "source": "https://www.facebook.com/photo.php?fbid=122374729148008877"
      }
    ]
  },
  "vgreen-land-space-charging-battery-swapping-philippines": {
    "title": "What a charging location looks like",
    "intro": "Archive views illustrate vehicle access and charging bays. Each proposed property requires its own survey.",
    "photos": [
      {
        "src": "/images/editorial/ev-charging-site-parking-layout-cover.webp",
        "caption": "Vehicle approach to an outdoor charging location.",
        "width": 1200,
        "height": 581,
        "source": "https://www.facebook.com/photo.php?fbid=122384488394008877"
      },
      {
        "src": "/images/editorial/vgreen-charging-payment-philippines-cover.webp",
        "caption": "Charging posts and cables beside a line of marked parking bays.",
        "width": 1200,
        "height": 900,
        "source": "https://www.facebook.com/photo.php?fbid=122361118322008877"
      }
    ]
  },
  "vinfast-vf3-best-selling-bev-philippines-2026": {
    "title": "A closer look at the VF 3",
    "photos": [
      {
        "src": "/images/editorial/vinfast-vf3-second-car-manila-cover.webp",
        "caption": "A blue VF 3 photographed head-on.",
        "width": 1200,
        "height": 799,
        "source": "https://www.facebook.com/photo.php?fbid=1006911385788199"
      },
      {
        "src": "/images/editorial/vinfast-vf3-quote-two-commute-patterns-cover.webp",
        "caption": "A yellow VF 3 viewed from the front quarter.",
        "width": 1200,
        "height": 899,
        "source": "https://www.facebook.com/photo.php?fbid=122371511264008877"
      },
      {
        "src": "/images/editorial/guide-photos/dtcar-431795efce9f2a7aa7.webp",
        "caption": "Front seats, dashboard and air outlets in a VF 3.",
        "width": 1200,
        "height": 1200,
        "source": "https://www.facebook.com/photo.php?fbid=122132593149059737"
      }
    ]
  },
  "green-gsm-driver-recruitment": {
    "title": "From the Green GSM fleet archive",
    "photos": [
      {
        "src": "/images/editorial/facebook-refresh/a-vinfast-fleet-quote-for-staggered-deliveries-photo.webp",
        "caption": "Electric taxis lined up at dusk.",
        "width": 1200,
        "height": 675,
        "source": "https://www.facebook.com/photo.php?fbid=122182999538747133"
      },
      {
        "src": "/images/editorial/green-gsm-driver-application-guide-cover.webp",
        "caption": "A view between two rows of fleet vehicles.",
        "width": 720,
        "height": 960,
        "source": "https://www.facebook.com/photo.php?fbid=122105618295380235"
      }
    ]
  }
};
