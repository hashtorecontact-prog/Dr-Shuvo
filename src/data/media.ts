import clinicInteriorImg from '../assets/images/clinic_interior_suite_1794948602511.jpg';
import clinicInteriorWebp from '../assets/images/clinic_interior_suite_1794948602511.webp';
import kneeAnatomyImg from '../assets/images/knee_joint_anatomy_1794948602863.jpg';
import kneeAnatomyWebp from '../assets/images/knee_joint_anatomy_1794948602863.webp';
import shoulderRehabImg from '../assets/images/shoulder_rehab_care_1794948604350.jpg';
import shoulderRehabWebp from '../assets/images/shoulder_rehab_care_1794948604350.webp';
import sportsKneeImg from '../assets/images/sports_knee_recovery_1794948605121.jpg';
import sportsKneeWebp from '../assets/images/sports_knee_recovery_1794948605121.webp';
import ankleCareImg from '../assets/images/ankle_physiotherapy_care_1794948604688.jpg';
import ankleCareWebp from '../assets/images/ankle_physiotherapy_care_1794948604688.webp';

import doctorHeroPortraitImg from '../assets/client/doctor-hero-portrait.jpg';
import doctorHeroPortraitWebp from '../assets/client/doctor-hero-portrait.webp';
import doctorProfileBadgeImg from '../assets/client/doctor-portrait.jpg';
import doctorProfileBadgeWebp from '../assets/client/doctor-portrait.webp';
import event1Img from '../assets/client/event-1.jpg';
import event1Webp from '../assets/client/event-1.webp';
import event2Img from '../assets/client/event-2.jpg';
import event2Webp from '../assets/client/event-2.webp';
import event3Img from '../assets/client/event-3.jpg';
import event3Webp from '../assets/client/event-3.webp';
import blogClient1Img from '../assets/client/blog-1.jpg';
import blogClient1Webp from '../assets/client/blog-1.webp';
import blogClient2Img from '../assets/client/blog-2.jpg';
import blogClient2Webp from '../assets/client/blog-2.webp';
import blogClient3Img from '../assets/client/blog-3.jpg';
import blogClient3Webp from '../assets/client/blog-3.webp';

export const mediaAssets = {
  clinic: clinicInteriorImg,
  kneeAnatomy: kneeAnatomyImg,
  shoulderRehab: shoulderRehabImg,
  sportsKnee: sportsKneeImg,
  ankleCare: ankleCareImg,
  doctorHeroPortrait: doctorHeroPortraitImg,
  doctorProfileBadge: doctorProfileBadgeImg,
  event1: event1Img,
  event2: event2Img,
  event3: event3Img,
  blogClient1: blogClient1Img,
  blogClient2: blogClient2Img,
  blogClient3: blogClient3Img,
} as const;

export type MediaAssetKey = keyof typeof mediaAssets;

export const mediaWebpAssets: Record<MediaAssetKey, string> = {
  clinic: clinicInteriorWebp,
  kneeAnatomy: kneeAnatomyWebp,
  shoulderRehab: shoulderRehabWebp,
  sportsKnee: sportsKneeWebp,
  ankleCare: ankleCareWebp,
  doctorHeroPortrait: doctorHeroPortraitWebp,
  doctorProfileBadge: doctorProfileBadgeWebp,
  event1: event1Webp,
  event2: event2Webp,
  event3: event3Webp,
  blogClient1: blogClient1Webp,
  blogClient2: blogClient2Webp,
  blogClient3: blogClient3Webp,
};

export const mediaDimensions: Record<MediaAssetKey, { width: number; height: number }> = {
  clinic: { width: 1376, height: 768 },
  kneeAnatomy: { width: 1200, height: 896 },
  shoulderRehab: { width: 1200, height: 896 },
  sportsKnee: { width: 1200, height: 896 },
  ankleCare: { width: 1200, height: 896 },
  doctorHeroPortrait: { width: 1254, height: 1254 },
  doctorProfileBadge: { width: 1254, height: 1254 },
  event1: { width: 960, height: 720 },
  event2: { width: 1280, height: 960 },
  event3: { width: 1200, height: 1600 },
  blogClient1: { width: 1086, height: 1358 },
  blogClient2: { width: 1145, height: 1374 },
  blogClient3: { width: 1145, height: 1374 },
};
