# Publishing the new site

The new site is on a branch called **`revamp-field-service-my`**. Your live
site (`main`) is untouched until you merge it. Pick one route.

---

## Route A: let Claude push it (easiest)

1. Open https://github.com/apps/claude/installations/select_target
2. Choose the **OpsNestMy** account, then **Only select repositories**, and tick
   **Ops-nest.dev**. Click **Install** (or **Save**).
3. Tell Claude: "push the website branch". Claude pushes
   `revamp-field-service-my` and opens a pull request.
4. Continue at **Merge and go live** below.

## Route B: push it yourself from your laptop

You received `ops-nest-website.zip` in the chat.

1. Unzip it anywhere, for example in `Documents`.
2. Open a terminal in the unzipped `ops-nest.dev` folder
   (Windows: open the folder in File Explorer, click the address bar, type
   `cmd`, press Enter).
3. Run:

   ```bash
   git push -u origin revamp-field-service-my
   ```

   If Git asks you to sign in, sign in with the GitHub account that owns
   **OpsNestMy**.

   If you use GitHub Desktop instead: **File, Add local repository**, pick the
   folder, then click **Publish branch**.

4. Continue at **Merge and go live**.

---

## Merge and go live

1. Open https://github.com/OpsNestMy/Ops-nest.dev
2. GitHub shows a yellow banner: **revamp-field-service-my had recent pushes**.
   Click **Compare & pull request**, then **Create pull request**.
3. Click **Merge pull request**, then **Confirm merge**.

### If Cloudflare is connected to GitHub

Cloudflare rebuilds the site by itself within a few minutes of the merge. To
watch it: Cloudflare dashboard, **Workers & Pages**, **ops-nest-dev**,
**Deployments**.

Check the build settings once (**Settings, Build**):

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

### If Cloudflare is not connected to GitHub

From the unzipped folder on your laptop (Route B), after merging:

```bash
git checkout main
git pull
npm install
npm run deploy
```

The first time, `wrangler` opens a browser window to sign in to Cloudflare.

---

## Check it worked (2 minutes)

1. Open https://ops-nest.dev and https://ops-nest.dev/ms
2. Tap **WhatsApp us**: WhatsApp should open with a message ready to send to
   +60 17-545 2345.
3. Fill in the form at the bottom with your own details. The email arrives
   where it always has: the deploy keeps your Cloudflare email settings
   (`keep_vars` in `wrangler.jsonc`), and nothing about how emails are sent
   has changed. Only the content is new (WhatsApp number and type of
   business, plus a Reply on WhatsApp button).
4. Google Search Console: request indexing of the home page and `/ms`, so the
   new favicon and the Malay page show up in search.

## Going back

Nothing is lost. To return to the old site, open the merged pull request on
GitHub and click **Revert**, then merge the revert.
