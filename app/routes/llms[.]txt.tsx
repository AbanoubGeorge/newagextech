export async function loader() {
  const body = `# New A.G.E X Tech

> Boutique software engineering — full-stack web applications, API integrations, and technical consulting. Built by Abanoub George.

## Pages
- [Home](https://newagextech.com/): Overview of services and featured work
- [Work](https://newagextech.com/work): Case studies and shipped projects
- [Services](https://newagextech.com/services): What we build
- [About](https://newagextech.com/about): Background and approach
- [Decision Log](https://newagextech.com/decision-log): Technical decisions and tradeoffs
- [Contact](https://newagextech.com/contact): Start a project

## Contact
- Email: hello@newagextech.com
`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}