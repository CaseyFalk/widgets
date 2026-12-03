<script lang="ts">
  /** A plain table: one heading per column, and rows of cells. The first cell of each row names the row. */
  let { columns, rows }: { columns: string[]; rows: string[][] } = $props()
</script>

<main>
  <table>
    <thead>
      <tr>
        {#each columns as column}<th scope="col">{column}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as [name, ...cells]}
        <tr>
          <th scope="row">{name}</th>
          {#each cells as cell}<td>{cell}</td>{/each}
        </tr>
      {/each}
    </tbody>
  </table>
</main>

<style>
  /* AO design system tokens, as in the other widgets. DIN OT is licensed, so Barlow stands in. The system has no
     table of its own, so this is built from its parts: column headings in its eyebrow style (uppercase, semibold,
     tracked, mid-grey), hairline rules in its border colour, square corners, no shadow, no fills, and no red. */
  main {
    --foreground: #4c4845;
    --heading: #2d2d2d;
    --mid-grey: #757575;
    --border: #e5e5e5;

    padding: 24px;
    font-family: 'DIN OT', 'din-ot', 'Barlow', system-ui, sans-serif;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 16px;
    line-height: 24px;
    color: var(--foreground);
    text-align: left;
  }
  th,
  td {
    padding: 16px 24px 16px 0;
    vertical-align: top;
    border-bottom: 1px solid var(--border);
  }
  :is(th, td):last-child {
    padding-right: 0;
  }
  thead th {
    padding-block: 0 12px;
    border-bottom: 2px solid var(--heading);
    font-size: 14px;
    line-height: 18px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--mid-grey);
  }
  /* The row's name: darker, a little heavier, and never broken over two lines if it can be helped. */
  tbody th {
    width: 1%;
    padding-right: 32px;
    font-weight: 600;
    color: var(--heading);
    white-space: nowrap;
  }
</style>
