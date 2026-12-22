import { Button } from "@/components/ui";
import { DownloadButton } from "@/components/release";
export default function Missing() {
  return (
    <div className="guide container-k text-center">
      <h1>We couldn’t find that page.</h1>
      <div className="actions">
        <Button href="/" variant="secondary">
          Back to home
        </Button>
        <DownloadButton />
      </div>
    </div>
  );
}
