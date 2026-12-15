import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AreaLinks from "@/components/AreaLinks";
import ConsultCard from "@/components/ConsultCard";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { faq } from "@/lib/faqs";
import { pics } from "@/lib/images";
import { serviceNode } from "@/lib/schema";
import { otherHelp, pastor } from "@/lib/site";

const path = "/christian-marriage-counseling";
const description =
  "Bible-based Christian marriage counseling in Citrus County, FL with Pastor Brandon Bankert in Hernando: communication, trust, money and family. Free consultation.";

/** What couples say when they seek help, and what counseling addresses. */
const struggles = [
  { said: "We can’t talk without it turning into a fight.", about: "Communication and conflict: learning to listen, to answer softly, and to settle things before the sun goes down." },
  { said: "I don’t know if I can trust you again.", about: "After an affair, lies or a secret: repentance, forgiveness, and the slow work of rebuilding trust." },
  { said: "Money is tearing us apart.", about: "Debt, spending, one earner or two: getting on the same page and making a plan you both keep." },
  { said: "We’re living like roommates.", about: "Distance and dryness: finding your way back to friendship, tenderness and intimacy." },
  { said: "His family, her family, our kids.", about: "In-laws, stepchildren, adult children and grandchildren: whose voice comes first, and how to say so kindly." },
  { said: "Retirement changed everything.", about: "A new season: sharing a house all day, a health crisis, caring for a parent, or a second marriage later in life." },
  {
    said: "One of us is drinking again.",
    about: "Addiction in the home: alcohol, pills, pornography or gambling, and the trust it breaks. Help for the one who is struggling and the one beside them.",
  },
  { said: "I can’t get out of bed.", about: "Depression and anxiety that have settled over a marriage or a home, met with hope from Scripture, alongside your doctor." },
  { said: "One of us is far from God.", about: "Faith differences: loving a spouse who doesn’t share your faith, or who has drifted from it." },
  { said: "We’re getting married.", about: "Premarital counseling: eight sessions to lay a foundation before the wedding." },
];


export const metadata: Metadata = {
  title: { absolute: "Biblical Marriage Counseling in Hernando, FL | Christian Couples" },
  description,
  alternates: { canonical: path },
  openGraph: { title: "Biblical Marriage Counseling in Hernando, FL", description, url: path, images: [{ url: pics.marriageCouple.src, width: pics.marriageCouple.w, height: pics.marriageCouple.h, alt: pics.marriageCouple.alt }] },
};

export default function MarriageCounseling() {
  return (
    <>
      <PageHero
        trail={[{ name: "Christian marriage counseling", path }]}
        eyebrow="Christian marriage counseling · Citrus County"
        title="Biblical marriage counseling in Hernando, Florida"
        lede={
          <p>
            Counsel from the Bible for marriages that are hurting, stuck, or simply tired, with {pastor.styled} in Hernando. The first consultation is
            free.
          </p>
        }
        photo={pics.marriageCouple}
      />

      <section className="bg-paper">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_22rem]">
          <article className="copy max-w-3xl text-lg text-ink/85">
            <p>
              Christian marriage counseling starts from what God says about marriage: that it is a covenant, that a husband and wife are one flesh,
              and that “a threefold cord is not quickly broken” (Ecclesiastes 4:12). Pastor Brandon listens to both of you, opens the Bible to the
              situation you are actually in, and helps you take practical steps you can keep at home.
            </p>
            <p>
              It is plain talk from a pastor who has been married since {pastor.marriedSince}, not a technique from a workbook. Couples come from
              Hernando, Inverness, Beverly Hills, Crystal River and every other part of Citrus County.
            </p>

            <h2>What Christian marriage counseling helps with</h2>
            <ul>
              <li>Conversations that keep turning into fights, the silent treatment, harsh words</li>
              <li>Trust after an affair, pornography, lies or a hidden debt</li>
              <li>Money: debt, spending habits, one income or two</li>
              <li>In-laws, stepchildren, blended families and adult children</li>
              <li>Distance and dryness: living like roommates, intimacy that has faded</li>
              <li>A new season: a baby, an empty nest, retirement, illness, caring for a parent</li>
              <li>A husband and wife who don’t share the same faith, or one who has drifted</li>
              <li>Thinking about separating, and wanting to try once more first</li>
            </ul>


            <h2>You are not the first to say it out loud</h2>
            <p>
              Most couples wait years before they ask for help. Here is what couples say when they finally do, and what Christian marriage
              counseling with Pastor Brandon works on.
            </p>
            <div className="not-prose my-8 overflow-hidden rounded-[2rem] shadow-lg">
              <Image src={pics.marriageCouple.src} alt={pics.marriageCouple.alt} width={pics.marriageCouple.w} height={pics.marriageCouple.h} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
            </div>
            <ul className="not-prose grid gap-x-10 gap-y-8 md:grid-cols-2">
              {struggles.map((s) => (
                <li key={s.said} className="border-t-2 border-accent/40 pt-5">
                  <p className="serif-italic text-2xl leading-snug text-night-deep">“{s.said}”</p>
                  <p className="mt-2 text-base text-ink/75">{s.about}</p>
                </li>
              ))}
            </ul>

            <h2>How marriage counseling sessions work</h2>
            <p>
              It starts with a <Link href="/free-consultation">free consultation</Link>. You tell Pastor Brandon what is going on, and he tells you
              honestly whether and how he can help. If you go ahead, counseling is a set number of sessions of about an hour each at Bethel Baptist
              Church on North McGee Drive in Hernando. You agree on the plan and the cost before the first session, and pay for the set up front, so
              there are no surprises along the way.
            </p>
            <p>
              Between sessions there is usually something to practice at home: a conversation to have, a passage to read together, a habit to start or
              stop. Change happens at home, not in the office.
            </p>
            <p>
              Upon completion of your counseling, you will receive a certificate of completion.
            </p>

            <h2>Certified marriage counseling grounded in Scripture</h2>
            <p>
              Pastor Brandon is a certified marriage counselor and provides Christian counseling under the oversight of Bethel Baptist Church.
              Counseling can complement medical or specialized care when additional support is needed, including for addiction, mental illness,
              or thoughts of self-harm.
            </p>
            <p>If there is abuse or danger in your home, couples counseling is not the right first step. Get safe first:</p>
            <ul>
              {otherHelp.map((h) => (
                <li key={h.name}>
                  <strong>{h.name}.</strong> {h.detail}
                </li>
              ))}
            </ul>

            <h2>Why couples choose a pastor for marriage counseling</h2>
            <ul>
              <li>Counsel grounded in Scripture, from someone who believes what it says about marriage.</li>
              <li>A local pastor you can meet face to face, not an app or a video call with a stranger.</li>
              <li>A clear plan and price before you start, after a free first conversation.</li>
              <li>A church family behind it, if you ever want one. You never have to join to be counseled.</li>
            </ul>

            <h2>Getting married instead?</h2>
            <p>
              Engaged couples should look at <Link href="/premarital-counseling">premarital counseling</Link>: eight sessions before the wedding. For
              help on your own, see <Link href="/faith-based-counseling">faith-based counseling</Link>.
            </p>
          </article>
          <ConsultCard />
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap pb-16 md:pb-24">
          <Faq title="Christian marriage counseling questions" items={[faq.therapy, faq.members, faq.cost, faq.sessions, faq.start, faq.confidential, faq.abuse, faq.where]} />
        </div>
      </section>

      <AreaLinks service="Christian marriage counseling" />
      <CtaBand heading="Your marriage is worth one conversation." />
      <JsonLd data={serviceNode("Christian marriage counseling", path, description, "Christian marriage counseling", pics.marriageCouple)} />
    </>
  );
}
