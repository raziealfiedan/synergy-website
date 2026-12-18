/* Synergy Architects project data. Edit this list to add projects; the pages update themselves. */
const SECTORS = [{key:'all',label:'All projects'},{key:'tourism',label:'Tourism & Public'},{key:'workplace',label:'Workplace'},{key:'residential',label:'Residential'},{key:'community',label:'Community'}];
const PROJECTS = [
 {
  "slug": "3d-placeholder",
  "name": "Project One",
  "sector": "residential",
  "status": "Placeholder",
  "location": "Sabah",
  "scope": "Sample model, not a real project",
  "story": "A sample tropical house that stands in until the model of a completed Synergy project is ready.",
  "images": [
   "assets/img/work/model.jpg"
  ],
  "client": null,
  "collab": null
 },
 {
  "slug": "papar-beach-club",
  "name": "Papar Beach Club",
  "sector": "tourism",
  "status": "Concept",
  "location": "Papar, Sabah",
  "scope": "Conceptual design",
  "story": "A beachfront club of timber, deep roofs and water, planned as a destination on the Papar coast.",
  "images": [
   "assets/img/work/papar-1.jpg",
   "assets/img/work/papar-2.jpg",
   "assets/img/work/papar-3.jpg"
  ],
  "client": null,
  "collab": null
 },
 {
  "slug": "sinsuran-renewal",
  "name": "Sinsuran Tourism Urban Renewal",
  "sector": "tourism",
  "status": "Ongoing",
  "location": "Kota Kinabalu",
  "scope": "Masterplan and streetscape design",
  "story": "Shade, local pattern and public space to bring visitors back to one of Kota Kinabalu’s old commercial quarters.",
  "images": [
   "assets/img/work/sinsuran-2.jpg",
   "assets/img/work/sinsuran-1.jpg",
   "assets/img/work/sinsuran-3.jpg",
   "assets/img/work/sinsuran-4.jpg"
  ],
  "client": "Dewan Bandaraya Kota Kinabalu",
  "collab": "JWA Design & Build"
 },
 {
  "slug": "mont-tiara-facade",
  "name": "Mont Tiara Façade",
  "sector": "residential",
  "status": "Completed",
  "location": "Donggongon, Sabah",
  "scope": "Façade renovation",
  "story": "A new face for a family home, with a clean gate line by day and warm light after dark.",
  "images": [
   "assets/img/work/tiara-2.jpg",
   "assets/img/work/tiara-1.jpg",
   "assets/img/work/tiara-3.jpg",
   "assets/img/work/tiara-4.jpg"
  ],
  "client": "Private client",
  "collab": null
 },
 {
  "slug": "sesb-keningau",
  "name": "Sabah Electricity Keningau Office",
  "sector": "workplace",
  "status": "Ongoing",
  "location": "Keningau, Sabah",
  "scope": "Office, canteen and guard house upgrade (design and build)",
  "story": "An upgrade of Sabah Electricity’s Keningau premises: office, canteen and guard house.",
  "images": [
   "assets/img/work/sesb-1.jpg",
   "assets/img/work/sesb-2.jpg"
  ],
  "client": "Sabah Electricity",
  "collab": "JWA Design & Build"
 },
 {
  "slug": "wetland-bird-hide",
  "name": "KK Wetland Bird Hide",
  "sector": "tourism",
  "status": "Concept",
  "location": "Kota Kinabalu",
  "scope": "Conceptual design",
  "story": "A quiet place over the water, where slender screens let visitors watch birds without disturbing them.",
  "images": [
   "assets/img/work/wetland-1.jpg",
   "assets/img/work/wetland-2.jpg",
   "assets/img/work/wetland-3.jpg",
   "assets/img/work/wetland-4.jpg"
  ],
  "client": null,
  "collab": null
 },
 {
  "slug": "lok-yuk-library",
  "name": "SM Lok Yuk Library",
  "sector": "community",
  "status": "Completed",
  "location": "Kota Kinabalu",
  "scope": "Library renovation (charity project)",
  "story": "A school library reworked into a bright, open room for reading and working together.",
  "images": [
   "assets/img/work/lokyuk-1.jpg",
   "assets/img/work/lokyuk-2.jpg",
   "assets/img/work/lokyuk-3.jpg"
  ],
  "client": "SM Lok Yuk",
  "collab": null
 },
 {
  "slug": "meridian-garden-facade",
  "name": "Meridian Garden Façade",
  "sector": "residential",
  "status": "Ongoing",
  "location": "Damai, Kota Kinabalu",
  "scope": "Façade renovation of a semi-detached house",
  "story": "Layered roofs and vertical fins give a semi-detached house a strong new profile.",
  "images": [
   "assets/img/work/meridian-1.jpg",
   "assets/img/work/meridian-2.jpg"
  ],
  "client": "Private client",
  "collab": null
 }
];
PROJECTS.forEach(p => { p.sectorLabel = SECTORS.find(s => s.key === p.sector).label; });
