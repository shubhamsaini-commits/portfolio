import riftTeam from '../story-telling/Rift-24hr-Hackathon/1771659413772.jpg'
import riftPass from '../story-telling/Rift-24hr-Hackathon/1771659396034.jpg'
import riftNight from '../story-telling/Rift-24hr-Hackathon/img1.jpg'
import cssScreen from '../story-telling/TechMate-PW-ioi-winner/1781369647447.jpg'
import trophy from '../story-telling/TechMate-PW-ioi-winner/1781369656340.jpg'
import cssGroup from '../story-telling/TechMate-PW-ioi-winner/1781369662447.jpg'
import desk from '../story-telling/Hacknite-organised/1786631416088.jpg'
import hacknitePass from '../story-telling/Hacknite-organised/1786631414563.jpg'
import hackniteTeam from '../story-telling/Hacknite-organised/1786631440225.jpg'
import freelancer from '../story-telling/Meta-small-business-summit/1787924162116.jpg'
import summit from '../story-telling/Meta-small-business-summit/1787924210595.jpg'
import masterclass from '../story-telling/Meta-small-business-summit/1787924167961.jpg'
import finalists from '../story-telling/Devlympics-finalist/1792590579266.jpg'
import finalistPasses from '../story-telling/Devlympics-finalist/1792590575954.jpg'
import afterDark from '../story-telling/Devlympics-finalist/1792590581399.jpg'
import volunteers from '../story-telling/Volunteering-GDGcloud-noida/photo_2026-12-19_15-56-22.jpg'
import volunteerPasses from '../story-telling/Volunteering-GDGcloud-noida/1794834644774.jpg'
import devverse from '../story-telling/Volunteering-GDGcloud-noida/1794834619273.jpg'
import devverseTeam from '../story-telling/Volunteering-GDGcloud-noida/1794834710454.jpg'

export const cssCertificate = 'https://drive.google.com/file/d/1P7OVfQ1wPxti-xuG3lefaW_AsGy337J5/view?usp=sharing'

export const stories = [
  {
    id: 'rift',
    event: 'RIFT',
    month: 'February',
    title: 'Participant #75.',
    text: [
      'Someone had written my name and the number 75 on a red and black badge. Once we were inside, my teammates and I had 24 hours to build PharmaGuard.',
      'Our prototype read genetic variants from a VCF file. Then came the tricky part. How do you explain what those letters might mean for someone’s response to a medicine, in words they can understand?',
    ],
    caption: '24 hours at RIFT',
    link: { href: '#medi', label: 'Related project · MediBuddy' },
    photos: [
      { src: riftTeam, alt: 'Our group wearing participant badges at RIFT', focus: '28%' },
      { src: riftPass, alt: 'My handwritten RIFT badge, number 75', sideways: true },
      { src: riftNight, alt: 'Outside the hackathon venue at night' },
    ],
  },
  {
    id: 'techmate',
    event: 'TechMate',
    month: 'June',
    title: 'A few circles and a trophy.',
    text: [
      'The target was on the big screen. My version was on the laptop below it. In the CSS Battle at PW Institute of Innovation, I had to match the two with just CSS. No AI, no outside help.',
      'I had to get the width of the stripe, the size of the centre circle and the gap between the two halves just right. Those little details won me first place.',
    ],
    caption: '1st place, CSS Battle!',
    cover: 1,
    link: { href: cssCertificate, label: 'View certificate' },
    photos: [
      { src: cssScreen, alt: 'The CSS Battle target on the monitor and my recreation on the laptop' },
      { src: trophy, alt: 'Holding my first-place CSS Battle trophy at TechMate', focus: '58%' },
      { src: cssGroup, alt: 'With the TechMate group at PW Institute of Innovation' },
    ],
  },
  {
    id: 'hacknite',
    event: 'Hacknite',
    month: 'August',
    title: 'The other side of the desk.',
    text: [
      'Six months after RIFT, my badge said “Tech Team.” I’d helped the Hackers Cult team build the website for Hacknite, a 12-hour national hackathon.',
      'On the day, I joined the registration crew. The people I’d been building for were standing right in front of me, phones in hand. When something was confusing, I got to hear about it immediately.',
    ],
    caption: 'On check-in duty',
    link: { href: 'https://hackerscult.online', label: 'Visit Hackers Cult' },
    photos: [
      { src: desk, alt: 'Checking participants in at the Hacknite registration desk', focus: '16%' },
      { src: hacknitePass, alt: 'My Hacknite tech team pass between two laptops' },
      { src: hackniteTeam, alt: 'The Hacknite team gathered on stage' },
    ],
  },
  {
    id: 'summit',
    event: 'Meta Small Business Summit',
    month: 'August',
    title: 'What happens after launch?',
    text: [
      'This time my badge said “Freelancer.” At Yashobhoomi in New Delhi, I met small business owners trying to turn visitors into customers.',
      'I used to think a lot about how to build a good website. I came home with two more questions. How will the right people find it? And once they do, what will make them stay?',
    ],
    caption: 'At the Meta summit',
    cover: 1,
    photos: [
      { src: freelancer, alt: 'My freelancer badge at the Meta Small Business Summit' },
      { src: summit, alt: 'At the Meta summit in New Delhi', focus: '71%' },
      { src: masterclass, alt: 'A masterclass on bringing visitors to a site and converting them into customers' },
    ],
  },
  {
    id: 'devlympics',
    event: 'Devlympics · NSUT',
    month: 'October',
    title: 'A change of plan at 5:20 a.m.',
    text: [
      'Deepak, Raksha and I were in the finals. We’d spent the night building AEGIS AI to catch discrepancies in specifications over 300 pages long, running a language model on local hardware.',
      'At 5:20 a.m., our technical walkthrough had to become a business pitch. Suddenly those conversations in Delhi came in handy. I’m grateful we got to make the case for who would use our tool, and why.',
    ],
    caption: 'Devlympics finalists',
    link: { href: '#aegis', label: 'Explore AEGIS AI' },
    photos: [
      { src: finalists, alt: 'Our three-person Devlympics team on the NSUT campus', focus: '44%' },
      { src: finalistPasses, alt: 'Our three participant badges over a laptop keyboard', sideways: true },
      { src: afterDark, alt: 'With Deepak and Raksha on campus after dark' },
    ],
  },
  {
    id: 'devverse',
    event: 'Devverse · GDG Cloud Noida',
    month: 'November',
    title: 'One more badge.',
    text: [
      '“Volunteer.” At Devverse in Okhla, I helped run stalls and hand out food. In between, I got to meet the developers and organisers who’d brought the whole day together.',
      'In February, I walked into a hackathon hoping to build something with my team. By November, I’d discovered how much I liked being the person who welcomes someone else in.',
    ],
    caption: 'The Devverse crew',
    photos: [
      { src: volunteers, alt: 'Volunteering with the GDG Cloud Noida crew at Devverse', focus: '43%' },
      { src: volunteerPasses, alt: 'Two volunteer badges at Devverse', sideways: true },
      { src: devverse, alt: 'The audience at a GDG Cloud Noida talk' },
      { src: devverseTeam, alt: 'The Devverse team together on stage' },
    ],
  },
]
