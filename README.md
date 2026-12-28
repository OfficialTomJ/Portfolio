# Portfolio

Source for my software engineering portfolio, live at **[thomas-johnston.com](https://www.thomas-johnston.com)**: a personal homepage with a letter signup, plus projects, experience, media and a small markdown blog.

Built with Next.js (App Router + a Pages Router blog route), React, TypeScript and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

## Deployment

Deployed on Vercel. Every push to `main` goes to production at thomas-johnston.com, and pull requests get preview deployments.

## Follower count

The homepage shows Instagram followers. Set `INSTAGRAM_ACCESS_TOKEN` in Vercel to keep it current, checked at most once an hour. The token comes from Meta's app dashboard and lasts 60 days, so it has to be renewed. Without it, or if it expires, the page shows the number saved in `src/lib/followers.ts`.

## Homepage signup

The signup on `/` is off by default. In production the form says the letters aren't open yet. Everywhere else it pretends to work, so the page after signup can be reviewed without saving anyone.

To turn it on, set all four in Vercel:

| Variable | Value |
| --- | --- |
| `SIGNUP_ENABLED` | `true` |
| `RESEND_API_KEY` | A full-access key (contacts need more than a sending key) |
| `RESEND_LETTERS_SEGMENT_ID` | The Resend segment new subscribers join, shared with Blueprint |
| `RESEND_LETTERS_TOPIC_ID` | The Resend topic they are opted in to. Send letters under this topic |

Each signup saves `letters_joined_at`, `letters_consent` and `letters_source` on the contact, so those contact properties have to exist in Resend. The form only saves contacts; it never sends an email.

`/ig` and `/tiktok` are short links for the bios. They set the source to `instagram` and `tiktok`.
