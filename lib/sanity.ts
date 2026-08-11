import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-01-01',
  useCdn: true,
})

const builder = imageUrlBuilder(client)
export const urlFor = (source: any) => builder.image(source)

export async function getHeroSlides() {
  return await client.fetch(`
    *[_type == "hero"][0] {
      slides[] {
        title,
        titleEs,
        subtitle,
        subtitleEs,
        image,
      }
    }
  `)
}

export async function getDocumentsByCategory(category: string) {
  return await client.fetch(`
    *[_type == "downloadDocument" && category == $category] {
      _id,
      title,
      titleEs,
      description,
      descriptionEs,
      category,
      fileSize,
      file {
        asset -> {
          url
        }
      }
    }
  `, { category })
}


export async function getAllDocuments() {
  return await client.fetch(`
    *[_type == "downloadDocument"] {
      _id,
      title,
      titleEs,
      description,
      descriptionEs,
      category,
      fileSize,
      file {
        asset -> {
          url
        }
      }
    }
  `)
}

export async function getAllEvents() {
  return await client.fetch(`*[_type == "event"] | order(date desc) {
    _id,
    title,
    titleEs,
    "slug": slug.current,
    date,
    type,
    typeEs,
    location,
    description,
    descriptionEs,
    "imageUrl": image.asset->url,
    signupUrl
  }`)
}

export async function getEventBySlug(slug: string) {
  return await client.fetch(
    `*[_type == "event" && slug.current == $slug][0] {
      _id,
      title,
      titleEs,
      "slug": slug.current,
      date,
      type,
      typeEs,
      location,
      description,
      descriptionEs,
      "imageUrl": image.asset->url,
      signupUrl
    }`,
    { slug }
  )
}

export async function getBoardMembers() {
  return await client.fetch(`*[_type == "boardMember"] | order(order asc) {
    _id,
    name,
    position,
    positionEs,
    company,
    companyPosition,
    bio,
    bioEs,
    email,
    "imageUrl": image.asset->url
  }`)
}

export async function getHonoraryCommissioners() {
  return await client.fetch(`*[_type == "honoraryCommissioner"] | order(order asc) {
    _id,
    name,
    position,
    positionEs,
    company,
    companyPosition,
    bio,
    bioEs,
    email,
    "imageUrl": image.asset->url
  }`)
}

export async function getMemberCompanies() {
  return await client.fetch(`*[_type == "memberCompany"] | order(name asc) {
    _id,
    name,
    sector,
    url,
    "logoUrl": logo.asset->url,
    showOnMain
  }`)
}

export async function getMainPageLogos() {
  return await client.fetch(`*[_type == "memberCompany" && showOnMain == true] | order(name asc) {
    _id,
    name,
    url,
    "logoUrl": logo.asset->url
  }`)
}

export async function getAllNews() {
  return await client.fetch(`*[_type == "news"] | order(date desc) {
    _id,
    title,
    titleEs,
    category,
    categoryEs,
    date,
    description,
    descriptionEs,
    "imageUrl": image.asset->url,
    externalUrl
  }`)
}

export async function getSpainIndiaDotImg() {
  return await client.fetch(`*[_type == "spainIndiaDotImg"][0] {
    title,
    "imageUrl": image.asset->url
  }`)
}

export async function getAboutSection() {
  return await client.fetch(`*[_type == "aboutSection"][0] {
    title,
    titleEs,
    paragraphs[]{ text, textEs },
    "backgroundImageUrl": backgroundImage.asset->url,
    videoUrl
  }`)
}

export async function getAboutPage() {
  return await client.fetch(`*[_type == "aboutPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs,
    sectionTitle,
    sectionTitleEs,
    "backgroundImageUrl": backgroundImage.asset->url,
    paragraphs[]{ text, textEs }
  }`)
}

export async function getIndoSpanishTies() {
  return await client.fetch(`*[_type == "indoSpanishTies"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs,
    sectionTitle,
    sectionTitleEs,
    "backgroundImageUrl": backgroundImage.asset->url,
    paragraphs[]{ text, textEs },
    sectorsTitle,
    sectorsTitleEs,
    sectorsIntro,
    sectorsIntroEs,
    sectors[]{ name, nameEs }
  }`)
}

export async function getEventsPageHero() {
  return await client.fetch(`*[_type == "eventsPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs
  }`)
}

export async function getMembershipPage() {
  return await client.fetch(`*[_type == "membershipPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs,
    sectionTitle,
    sectionTitleEs,
    "backgroundImageUrl": backgroundImage.asset->url,
    paragraphs[]{ text, textEs },
    benefitsTitle,
    benefitsTitleEs,
    benefits[]{
      "iconUrl": icon.asset->url,
      title,
      titleEs,
      description,
      descriptionEs
    }
  }`)
}

export async function getBecomeMemberHero() {
  return await client.fetch(`*[_type == "becomeMemberPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs
  }`)
}

export async function getMembersListHero() {
  return await client.fetch(`*[_type == "membersListPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs
  }`)
}

export async function getNewsHero() {
  return await client.fetch(`*[_type == "newsPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs,
    subTitle,
    subTitleEs
  }`)
}

export async function getContactPage() {
  return await client.fetch(`*[_type == "contactPage"][0] {
    "heroImageUrl": heroImage.asset->url,
    heroTitle,
    heroTitleEs,
    subTitle,
    subTitleEs,
    address,
    addressEs,
    phone1,
    phone2,
    email,
    officeHoursDays,
    officeHoursDaysEs,
    officeHoursTime,
    mapEmbedUrl
  }`)
}