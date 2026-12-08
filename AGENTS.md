<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- All `/m/$module` dashboards use a shared role-switch sidebar with a desktop rail and mobile drawer so users can reach every dashboard from any module.
- Work Place is an authenticated top-level workspace with browser-local drafts; agent requests use an authenticated server function and return suggestions only, because the app must not expose arbitrary host commands or unscoped mutations.
