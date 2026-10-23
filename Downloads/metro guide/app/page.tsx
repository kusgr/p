import { Button, Container, Tag } from "@/components";

export default function Home() {
  return (
    <Container className="placeholder-page">
      <Tag>India metro guide</Tag>
      <h1>Find your way, before you step onto the platform.</h1>
      <p>
        Clear metro information for everyday trips, first visits, and everything in between.
      </p>
      <Button type="button" disabled>
        Search coming soon
      </Button>
    </Container>
  );
}
