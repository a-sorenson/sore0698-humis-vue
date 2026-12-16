import {createRouter, createWebHistory} from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import UndergraduateLandingPage from "@/views/undergraduate-students/UndergraduateLandingPage.vue";
import UndergraduateAdivising from "@/views/undergraduate-students/UndergraduateAdivising.vue";
import Error from "@/views/Error.vue";
import UndergraduateHome from "@/views/undergraduate-students/UndergraduateHome.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HumisHomepage,
            meta: {
                prettyName: 'Home page',
                hideMe: true,
            }
        },
        {
            path: '/about',
            name: 'about',
            component: AboutUs,
            meta: {
                prettyName: 'About Us',
            }
        },
        {
            path: '/contact-us',
            name: 'contact-us',
            component: ContactUs,
            meta: {
                prettyName: 'Contact Us!',
            }
        },
        {
            path: '/faculty-and-staff',
            name: 'faculty-and-staff',
            component: FacultyAndStaffLandingPage,
            redirect: {name: 'new-faculty'},
            /* These are this pages's (route's) child routes (or pages) */
            children: [
                {
                    path: 'new-faculty',
                    name: 'new-faculty',
                    component: NewFaculty,
                },
                {
                    path: 'faculty-listing',
                    name: 'faculty-listing',
                    component: FacultyListing,
                },
                {
                    path: 'staff-listing',
                    name: 'staff-listing',
                    component: StaffListing,
                },
                {
                    path: 'faculty-details/:facultyId',
                    name: 'faculty-details',
                    component: FacultyDetails,
                }
            ],
            meta: {
                prettyName: 'Faculty and Staff',
            }
        },
        {
            path: '/undergraduate-students',
            name: 'undergraduate-students',
            component: UndergraduateLandingPage,
            redirect: {name: 'undergraduate-home'},
            children: [
                {
                    path: 'undergraduate-home',
                    name: 'undergraduate-home',
                    component: UndergraduateHome,
                },
                {
                    path: 'undergraduate-advising',
                    name: 'undergraduate-advising',
                    component: UndergraduateAdivising,
                },
                {
                    path: 'requirements',
                    name: 'requirements',
                    component: Error,
                },
                {
                    path: 'scholarships',
                    name: 'scholarships',
                    component: Error,
                },
                {
                    path: 'graduation',
                    name: 'graduation',
                    component: Error,
                },
                {
                    path: 'handbook',
                    name: 'handbook',
                    component: Error,
                },
                {
                    path: 'student-advisory-committee',
                    name: 'student-advisory-committee',
                    component: Error,
                },
                {
                    path: 'phi-alpha-theta',
                    name: 'phi-alpha-theta',
                    component: Error,
                },
            ],
            meta: {
                prettyName: 'Undergraduate Students',
            }
        }
    ],
})

export default router
