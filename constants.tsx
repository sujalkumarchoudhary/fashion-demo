
import React from 'react';
import { CollectionItem, ProcessStep } from './types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    icon: 'straighten',
    title: 'Measurement',
    description: 'A private consultation to capture over 30 unique measurements and your posture profile.'
  },
  {
    number: '02',
    icon: 'content_cut',
    title: 'Drafting',
    description: 'A hand-drawn paper pattern is created from scratch, unique only to your body shape.'
  },
  {
    number: '03',
    icon: 'accessibility_new',
    title: 'Fittings',
    description: 'Multiple fittings ensure the drape and silhouette are refined to absolute perfection.'
  },
  {
    number: '04',
    icon: 'verified',
    title: 'Completion',
    description: 'Final hand-finished details and pressing. Your sartorial masterpiece is ready.'
  }
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: '1',
    title: 'The Savile Executive',
    description: 'ITALIAN WOOL • NAVY HERRINGBONE',
    category: 'Executive',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDK8OpM19K5NHUPB_TPpKZtQ6XF7-BKujmR7gBr3wACdJu-B_d9d2R1NhJj2ZT8ic8RtqvNh0jTYUi5khZ7WXza2XQ9wW0Jiz_IILm2kP-CLYhFNcqGT2_wfGeEoeFKgZmtQVO3ZvJWEowrQOh9aqRbWK7WmI7TSlBPfAYKvOoAtDa9MyDnCXkfmDZcm8nml2ZsK3CQAv2flWo7eN5w4cak-2m-c5hfy4I10s0al2M9VVJNXBgQWXVM80VI2r6UKlLvGSCANds5hQ'
  },
  {
    id: '2',
    title: 'Midnight Gala',
    description: 'VELVET & SILK • TUXEDO',
    category: 'Formal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwppd4UepKQn7wgrShVEkAkzT8oa-28XICL-M6HxAvNXCz3zC7cXJGSWoQyZfmvWVOa0z4uXNb-XtHlimte-kmoef3OTKzZHMmdfhnxNKiJTwdBmCbCEXp3qcfpUvMpxdqlPys_7Hj6IgJHzM80-DGEKHUgFcvoLhuUAt9XtcGZDUCZTyIAD-V9QHw6wHU9aiGAaPKfD1gOCxq34_KEWLkrn62md4rjrc5WfUjJ7yreViS549xmQ-HiATU66Xz-4GnhLYydr9673U'
  },
  {
    id: '3',
    title: 'The Heritage Tweed',
    description: 'SCOTTISH TWEED • EARTH TONES',
    category: 'Casual',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEiQy157fiDdBmCGvOQVpXXwzb4QScK9tDOAiiEU_EEkk5QhDfI3T_qXf-MT9_8lN9RFFtsyzd4bFlxSCs8daYSrZ7Zww35CE2AnLMxVHZIjNbcdfGWVye58GAw2SvZsGmTda6oqiHbXQnvOtrNocmsN3wwWfW-T7xOLOGIH1KC4jEKUvZclOsmYszGn7X93207GqQkoVSP-Rg10M6YX72vDMPj_A0mI-v6BzyLhTeE-nQE6VzN5rBPEE2QKZPGT4EhPISbcNKs-s'
  }
];
