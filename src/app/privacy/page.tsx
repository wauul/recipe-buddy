import { getTranslation } from '@/lib/i18n-server';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How Recipe Buddy uses account information, recipes and Google sign-in data.',
};

export default function PrivacyPage() {
  const { t } = getTranslation();
  return (
    <main id="main" tabIndex={-1} className="privacy-page">
      <Link href="/" className="text-button">
        {t('Recipe Buddy home')}
      </Link>
      <h1>{t('Privacy in the kitchen')}</h1>
      <p className="privacy-date">{t('Updated October 3, 2026')}</p>
      <p>
        {t(
          'Recipe Buddy keeps your recipe collection private until you choose to share a recipe with a friend. This page explains what information the app stores and how it is used.',
        )}
      </p>
      <section aria-labelledby="privacy-account">
        <h2 id="privacy-account">{t('Your chef account')}</h2>
        <p>
          {t(
            'We store your email address, chef name and account preferences to identify your account, sign you in and show your contributions. Email signup stores a hashed password. The app uses essential session cookies to keep you signed in.',
          )}
        </p>
      </section>
      <section aria-labelledby="privacy-google">
        <h2 id="privacy-google">{t('When you sign in with Google')}</h2>
        <p>
          {t(
            'Google provides your verified email address, name, profile picture and a provider account identifier. Recipe Buddy stores that identity and the authentication tokens returned by Google to create or connect your account and support sign-in. It requests only basic identity information, without access to Gmail, Drive, Calendar or your contacts.',
          )}
        </p>
        <p>
          {t(
            'Google account information is used for authentication and account identification. It is not sold, used for advertising or sent to the recipe AI service. You can remove Recipe Buddy’s access in your Google Account’s third-party connections settings. Removing that connection does not automatically delete your Recipe Buddy account or recipes.',
          )}
        </p>
      </section>
      <section aria-labelledby="privacy-recipes">
        <h2 id="privacy-recipes">{t('Recipes, sharing and reviews')}</h2>
        <p>
          {t(
            'The app stores recipes, uploaded photos, cooking activity, friend connections, shares, kitchen twists, comments and apron reviews. These support your collection, shopping lists and chef level. A shared recipe is visible to its owner and current recipients. Other chefs see your chef name on your contributions; sharing a recipe does not expose your email address to its other recipients.',
          )}
        </p>
        <p>
          {t(
            'Ending a share removes the recipient’s access. Previous comments and reviews remain with the recipe unless removed. Deleting a recipe removes its associated shares, activity and contributions. People may retain information they already copied.',
          )}
        </p>
      </section>
      <section aria-labelledby="privacy-services">
        <h2 id="privacy-services">{t('Services that run the app')}</h2>
        <p>
          {t(
            'Vercel hosts the app and supplies usage and performance analytics. Neon hosts its PostgreSQL database. These providers process data needed to deliver, secure and monitor the service. The app keeps temporary abuse-prevention counters using hashed identifiers.',
          )}
        </p>
        <p>
          {t(
            'If you choose AI recipe import or optional roast generation, the relevant recipe text is sent to Groq to produce that result. Website import fetches the public URL you submit. Manual recipe entry remains available without AI import. The app does not send your Google profile or authentication tokens to Groq.',
          )}
        </p>
        <p>
          {t(
            'When you save or prepare a recipe, its title, ingredients, methods and roast are sent to Groq to save English and French versions in the database. Kitchen contributions are translated once per language and reused. Saved originals stay intact. Google identity data and authentication tokens are never included.',
          )}
        </p>
      </section>
      <section aria-labelledby="privacy-extension" id="browser-extension">
        <h2 id="privacy-extension">{t('Recipe Buddy browser extension')}</h2>
        <p>{t('The extension reads recipe metadata on HTTPS pages locally to identify recipes and offer an Add to Recipe Buddy prompt. It does not record or retain your browsing history. Dismiss a suggestion or turn suggestions off in the extension popup; Chrome’s site-access settings can also limit where it runs.')}</p>
        <p>{t('Only when you click Add does the extension send the selected page URL and available recipe title, image URL, servings, ingredients and instructions to Recipe Buddy. The app temporarily keeps the draft in this tab’s session storage during sign-in, removes the transfer from the address bar, and clears the draft after opening the editor. Nothing is saved to your account until you choose Save recipe. The saved recipe then follows the app practices described above, including optional features and saved recipe translations.')}</p>
        <p>{t('The extension stores only its suggestions preference and chosen app address in Chrome’s local extension storage. It does not read passwords, authentication cookies, financial information, health information, location, contacts or private account tokens. It has no advertising or analytics SDK and does not sell recipe data or use it for advertising. Opening its popup may load a recipe image from the publisher without sending a referrer.')}</p>
        <p>{t('You can remove local extension preferences by uninstalling the extension or clearing its storage. Clearing app session storage or closing the import tab discards a pending draft. Delete saved recipes in Recipe Buddy, or use the contact below to request account-data deletion. Recipe data is transferred only to provide the requested import and related Recipe Buddy features, never to data brokers or for credit or lending decisions.')}</p>
      </section>
      <section aria-labelledby="privacy-browser">
        <h2 id="privacy-browser">{t('On your device')}</h2>
        <p>
          {t(
            'Theme and language preferences, the cookie-notice choice and shopping-list selections and checkmarks are stored in your browser. Shopping data is separated by chef account on that browser. Clearing browser storage removes these local preferences and lists. The app does not use advertising cookies.',
          )}
        </p>
      </section>
      <section aria-labelledby="privacy-control">
        <h2 id="privacy-control">{t('Your choices and questions')}</h2>
        <p>
          {t(
            'You can edit your chef name, change preferences, delete your recipes, remove your reviews and stop sharing through the app. Account information is retained while your account remains in use; this version has no self-service account-deletion screen.',
          )}
        </p>
        <p>
          {t(
            'To request access, correction or deletion of account information, or ask a privacy question, contact',
          )}{' '}
          <a href="mailto:contact@recipebuddy.waelfz.com">{t('contact@recipebuddy.waelfz.com')}</a>
          {t(
            '. Requests may require verification that you own the account. We will update this page if the app’s data practices change.',
          )}
        </p>
      </section>
    </main>
  );
}
