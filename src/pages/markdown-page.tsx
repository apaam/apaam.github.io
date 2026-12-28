import {Redirect} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Keep old links to the starter page useful.
export default function ResourcesRedirect() {
  return <Redirect to={useBaseUrl('/docs/resources/')}/>;
}
